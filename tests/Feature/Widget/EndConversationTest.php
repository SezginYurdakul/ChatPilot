<?php

namespace Tests\Feature\Widget;

use App\Events\ConversationUpdated;
use App\Events\MessageSent;
use App\Models\Conversation;
use Illuminate\Support\Facades\Event;
use Illuminate\Testing\TestResponse;
use Tests\TestCase;

class EndConversationTest extends TestCase
{
    private function send(Conversation $conversation, string $action, array $data = []): TestResponse
    {
        return $this->postJson(
            "/api/v1/conversations/{$conversation->id}/{$action}",
            $data,
            $this->widgetHeaders($conversation->site->api_key, $conversation->visitor_token),
        );
    }

    public function test_visitor_can_end_the_conversation_once(): void
    {
        Event::fake([ConversationUpdated::class, MessageSent::class]);
        $conversation = $this->createConversation($this->createSite($this->createUser()));

        $this->send($conversation, 'end')->assertOk()->assertJsonPath('conversation_status', 'closed');
        $this->send($conversation, 'end')->assertOk();

        $this->assertSame('closed', $conversation->fresh()->status);
        $this->assertSame(['The visitor ended the conversation.'], $conversation->messages()->pluck('text')->all());
        Event::assertDispatchedTimes(ConversationUpdated::class, 1);
        Event::assertDispatchedTimes(MessageSent::class, 1);
        $this->send($conversation, 'messages', ['text' => 'Hi'])->assertForbidden();
    }

    public function test_visitor_cannot_end_or_rate_another_conversation(): void
    {
        $site = $this->createSite($this->createUser());
        $other = $this->createConversation($site, ['status' => 'closed']);
        $headers = $this->widgetHeaders($site->api_key, $this->createConversation($site)->visitor_token);

        $this->postJson("/api/v1/conversations/{$other->id}/end", [], $headers)->assertForbidden();
        $this->postJson("/api/v1/conversations/{$other->id}/rating", ['rating' => 1], $headers)->assertForbidden();
        $this->assertNull($other->fresh()->rating);
    }

    public function test_ended_conversation_can_be_rated_from_one_to_five(): void
    {
        Event::fake([ConversationUpdated::class]);
        $conversation = $this->createConversation($this->createSite($this->createUser()));

        $this->send($conversation, 'rating', ['rating' => 5])->assertStatus(422);
        $this->assertNull($conversation->fresh()->rating);

        $conversation->update(['status' => 'closed']);
        foreach ([0, 6, 2.5, 'good', null] as $invalid) {
            $this->send($conversation, 'rating', ['rating' => $invalid])->assertStatus(422);
        }
        Event::assertNotDispatched(ConversationUpdated::class);

        $this->send($conversation, 'rating', ['rating' => 5])->assertOk()->assertJsonPath('rating', 5);
        Event::assertDispatched(ConversationUpdated::class, fn ($event) => $event->broadcastWith() === [
            'conversation_id' => $conversation->id, 'status' => 'closed', 'rating' => 5,
        ]);
    }

    public function test_admin_status_changes_reach_the_visitor(): void
    {
        [$admin, $token] = $this->createAuthenticatedUser();
        $conversation = $this->createConversation($this->createSite($admin), ['rating' => 4]);
        Event::fake([ConversationUpdated::class]);

        foreach (['closed', 'active', 'archived'] as $status) {
            $this->patchJson("/api/v1/admin/conversations/{$conversation->id}", ['status' => $status], $this->authHeaders($token))
                ->assertOk()
                ->assertJsonPath('conversation.status', $status)
                ->assertJsonPath('conversation.rating', 4);
        }

        Event::assertDispatchedTimes(ConversationUpdated::class, 3);
        $this->assertSame(
            ['This conversation has been closed.', 'This conversation has been reopened.'],
            $conversation->messages()->orderBy('id')->pluck('text')->all(),
        );
    }
}
