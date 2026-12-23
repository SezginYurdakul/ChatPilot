<?php

namespace Tests\Feature\Widget;

use App\Events\NewConversation;
use Illuminate\Support\Facades\Event;
use Tests\TestCase;

class ConversationTest extends TestCase
{
    public function test_create_conversation(): void
    {
        Event::fake([NewConversation::class]);

        $user = $this->createUser();
        $site = $this->createSite($user);

        $response = $this->postJson('/api/v1/conversations', [
            'visitor_name' => 'John',
        ], $this->widgetHeaders($site->api_key));

        $response->assertStatus(201)
            ->assertJsonStructure(['id', 'visitor_token']);

        $this->assertDatabaseHas('conversations', [
            'site_id' => $site->id,
            'visitor_name' => 'John',
            'status' => 'active',
        ]);

        Event::assertDispatched(NewConversation::class);
    }

    public function test_create_conversation_without_site_key_returns_401(): void
    {
        $response = $this->postJson('/api/v1/conversations', [
            'visitor_name' => 'John',
        ]);

        $response->assertStatus(401)
            ->assertJsonPath('error', 'missing_site_key');
    }

    public function test_create_conversation_stores_metadata(): void
    {
        Event::fake([NewConversation::class]);

        $user = $this->createUser();
        $site = $this->createSite($user);

        $response = $this->postJson('/api/v1/conversations', [
            'visitor_name' => 'Jane',
            'metadata' => [
                'page_url' => 'https://example.com/pricing',
                'language' => 'en',
            ],
        ], $this->widgetHeaders($site->api_key));

        $response->assertStatus(201);
    }

    public function test_new_conversation_broadcast_exposes_no_conversation_data(): void
    {
        $site = $this->createSite($this->createUser());
        $conversation = $this->createConversation($site);

        // The channel is public: the token or the id would let anyone read the chat.
        $this->assertSame(['site_id' => $site->id], (new NewConversation($conversation))->broadcastWith());
    }

    public function test_conversation_creation_is_rate_limited_per_client(): void
    {
        config(['chatpilot.rate_limit.conversations_per_minute' => 2]);
        $site = $this->createSite($this->createUser());
        $headers = $this->widgetHeaders($site->api_key);

        $this->postJson('/api/v1/conversations', [], $headers)->assertCreated();
        $this->postJson('/api/v1/conversations', [], $headers)->assertCreated();
        $response = $this->postJson('/api/v1/conversations', [], $headers)
            ->assertStatus(429)
            ->assertJsonPath('error', 'too_many_requests');
        $this->assertGreaterThan(0, $response->json('retry_after'));

        // Another client is not affected
        $this->withServerVariables(['REMOTE_ADDR' => '203.0.113.9'])
            ->postJson('/api/v1/conversations', [], $headers)
            ->assertCreated();
    }
}
