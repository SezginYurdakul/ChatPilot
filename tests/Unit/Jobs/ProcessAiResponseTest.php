<?php

namespace Tests\Unit\Jobs;

use App\Events\MessageSent;
use App\Events\TypingStarted;
use App\Jobs\ProcessAiResponse;
use App\Models\Message;
use App\Services\Ai\AiProviderInterface;
use App\Services\AiService;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Support\Facades\Event;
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
}
