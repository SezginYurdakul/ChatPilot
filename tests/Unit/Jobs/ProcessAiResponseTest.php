<?php

namespace Tests\Unit\Jobs;

use App\Events\MessageSent;
use App\Events\TypingStarted;
use App\Jobs\ProcessAiResponse;
use App\Models\Conversation;
use App\Models\Message;
use App\Services\Ai\AiProviderInterface;
use App\Services\AiService;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Http;
use Mockery;
use RuntimeException;
use Tests\TestCase;

class ProcessAiResponseTest extends TestCase
{
    public function test_typing_and_reply_events_are_both_broadcast_immediately(): void
    {
        // If only one of them were queued, the widget could receive "typing" after the reply.
        $this->assertInstanceOf(ShouldBroadcastNow::class, new TypingStarted('conversation-id', 'ai'));
        $this->assertInstanceOf(ShouldBroadcastNow::class, new MessageSent(Message::factory()->make()));
    }

    public function test_typing_event_is_sent_before_the_reply(): void
    {
        $order = [];
        Event::listen(TypingStarted::class, function () use (&$order) {
            $order[] = 'typing';
        });
        Event::listen(MessageSent::class, function () use (&$order) {
            $order[] = 'message';
        });

        $this->runJobWithReply();

        $this->assertSame(['typing', 'message'], $order);
    }

    public function test_failed_typing_broadcast_does_not_block_the_reply(): void
    {
        Event::listen(TypingStarted::class, function () {
            throw new RuntimeException('Broadcast server unavailable');
        });

        $conversation = $this->runJobWithReply();

        $this->assertDatabaseHas('messages', [
            'conversation_id' => $conversation->id,
            'sender_type' => 'ai',
            'text' => 'Hello!',
        ]);
    }

    private function runJobWithReply()
    {
        [$user] = $this->createAuthenticatedUser();
        $conversation = $this->createConversation($this->createSite($user));
        Message::factory()->create(['conversation_id' => $conversation->id, 'sender_type' => 'visitor']);

        $provider = Mockery::mock(AiProviderInterface::class);
        $provider->shouldReceive('chat')->once()->andReturn([
            'text' => 'Hello!', 'prompt_tokens' => 1, 'completion_tokens' => 1, 'model' => 'test',
        ]);
        $ai = Mockery::mock(AiService::class);
        $ai->shouldReceive('buildHistory')->andReturn([]);
        $ai->shouldReceive('resolve')->andReturn($provider);

        (new ProcessAiResponse($conversation))->handle($ai);

        return $conversation;
    }

    public function test_failed_job_sends_a_fallback_message_and_logs_the_error(): void
    {
        $conversation = $this->createConversation($this->createSite($this->createUser(), ['ai_provider' => 'openai']));

        (new ProcessAiResponse($conversation))->failed(new RuntimeException('Provider down'));

        $this->assertSame(1, $conversation->messages()->where('sender_type', 'ai')->count());
        $this->assertDatabaseHas('ai_logs', ['conversation_id' => $conversation->id, 'error' => 'Provider down']);
    }

    public function test_provider_outage_is_retried_and_then_answered_once(): void
    {
        config(['queue.default' => 'database']);
        Http::fake(['*' => Http::response('', 503)]);
        $conversation = $this->createConversation($this->createSite($this->createUser(), [
            'ai_provider' => 'openai',
            'ai_api_key' => 'key',
        ]));
        Message::factory()->create(['conversation_id' => $conversation->id, 'sender_type' => 'visitor']);

        // Run a real worker over the job and its retries
        for ($i = 0; $i < 5; $i++) {
            $this->artisan('queue:work', ['--queue' => 'ai', '--stop-when-empty' => true, '--sleep' => 0]);
            $this->travel(15)->seconds();
        }

        $this->assertCount(3, Http::recorded(fn ($request) => str_contains($request->url(), 'openai')));
        $this->assertSame(1, $conversation->messages()->where('sender_type', 'ai')->count());
        $this->assertDatabaseMissing('jobs', ['queue' => 'ai']);
    }

    public function test_ai_requests_are_limited_per_site(): void
    {
        config(['queue.default' => 'database', 'chatpilot.ai.max_requests_per_minute' => 2]);
        Http::fake(['*' => Http::response(['choices' => [['message' => ['content' => 'Hi']]]])]);
        $conversation = $this->createConversation($this->createSite($this->createUser(), [
            'ai_provider' => 'openai',
            'ai_api_key' => 'key',
        ]));
        $aiRequests = fn () => count(Http::recorded(fn ($request) => str_contains($request->url(), 'openai')));
        Message::factory()->count(5)->create(['conversation_id' => $conversation->id, 'sender_type' => 'visitor']);

        $this->artisan('queue:work', ['--queue' => 'ai', '--stop-when-empty' => true, '--sleep' => 0]);
        $this->assertSame(2, $aiRequests());

        // Waiting for the limit does not use up attempts: the rest is answered in later minutes
        for ($i = 0; $i < 2; $i++) {
            $this->travel(65)->seconds();
            $this->artisan('queue:work', ['--queue' => 'ai', '--stop-when-empty' => true, '--sleep' => 0]);
        }
        $this->assertSame(5, $aiRequests());
        $this->assertDatabaseMissing('messages', ['text' => 'Sorry, I am currently unavailable. An admin will respond shortly.']);
    }

    public function test_no_ai_reply_is_added_to_an_ended_conversation(): void
    {
        $conversation = $this->createConversation($this->createSite($this->createUser(), [
            'ai_provider' => 'openai',
            'ai_api_key' => 'key',
        ]));
        Message::factory()->create(['conversation_id' => $conversation->id, 'sender_type' => 'visitor']);
        $conversation->messages()->where('sender_type', '!=', 'visitor')->delete();
        $calls = 0;

        // The visitor ends the conversation while the provider is answering
        Http::fake(function () use ($conversation, &$calls) {
            $calls++;
            Conversation::whereKey($conversation->id)->update(['status' => 'closed']);

            return Http::response(['choices' => [['message' => ['content' => 'Too late']]]]);
        });
        (new ProcessAiResponse($conversation->fresh()))->handle(app(AiService::class));
        $this->assertSame(1, $calls);

        // Already ended: the provider is not called, and a failed job stays silent
        (new ProcessAiResponse($conversation->fresh()))->handle(app(AiService::class));
        (new ProcessAiResponse($conversation->fresh()))->failed(null);
        $this->assertSame(1, $calls);
        $this->assertSame(0, $conversation->messages()->where('sender_type', 'ai')->count());
    }
}
