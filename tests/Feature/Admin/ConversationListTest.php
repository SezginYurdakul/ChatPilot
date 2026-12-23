<?php

namespace Tests\Feature\Admin;

use App\Models\Message;
use Tests\TestCase;

class ConversationListTest extends TestCase
{
    public function test_list_conversations(): void
    {
        [$user, $token] = $this->createAuthenticatedUser();
        $site = $this->createSite($user);
        $this->createConversation($site, ['last_message_at' => now()]);
        $this->createConversation($site, ['last_message_at' => now()->subHour()]);

        $response = $this->getJson('/api/v1/admin/conversations', $this->authHeaders($token));

        $response->assertOk()
            ->assertJsonCount(2, 'data');
    }

    public function test_list_conversations_filters_by_status(): void
    {
        [$user, $token] = $this->createAuthenticatedUser();
        $site = $this->createSite($user);
        $this->createConversation($site, ['status' => 'active', 'last_message_at' => now()]);
        $this->createConversation($site, ['status' => 'closed', 'last_message_at' => now()]);

        $response = $this->getJson('/api/v1/admin/conversations?status=active', $this->authHeaders($token));

        $response->assertOk()
            ->assertJsonCount(1, 'data');
    }

    public function test_list_conversations_only_shows_owned_sites(): void
    {
        [$user, $token] = $this->createAuthenticatedUser();
        $ownSite = $this->createSite($user);
        $this->createConversation($ownSite, ['last_message_at' => now()]);

        // Another user's site
        $otherUser = $this->createUser();
        $otherSite = $this->createSite($otherUser);
        $this->createConversation($otherSite, ['last_message_at' => now()]);

        $response = $this->getJson('/api/v1/admin/conversations', $this->authHeaders($token));

        $response->assertOk()
            ->assertJsonCount(1, 'data');
    }

    public function test_list_conversations_requires_authentication(): void
    {
        $response = $this->getJson('/api/v1/admin/conversations');

        $response->assertStatus(401);
    }

    public function test_list_conversations_is_paginated(): void
    {
        [$user, $token] = $this->createAuthenticatedUser();
        $site = $this->createSite($user);

        for ($i = 0; $i < 25; $i++) {
            $this->createConversation($site, ['last_message_at' => now()->subMinutes($i)]);
        }

        $response = $this->getJson('/api/v1/admin/conversations', $this->authHeaders($token));

        $response->assertOk()
            ->assertJsonCount(20, 'data')
            ->assertJsonPath('last_page', 2);
    }

    public function test_list_conversations_includes_assigned_sites(): void
    {
        $superAdmin = $this->createSuperAdmin();
        $admin = $this->createUser();
        $site = $this->createSite($superAdmin);
        $admin->assignedSites()->attach($site->id);
        $this->createConversation($site, ['last_message_at' => now()]);
        $token = $admin->createToken('admin')->plainTextToken;

        $response = $this->getJson('/api/v1/admin/conversations', $this->authHeaders($token));

        $response->assertOk()
            ->assertJsonCount(1, 'data');
    }

    public function test_list_includes_last_message_and_unread_count_but_no_visitor_token(): void
    {
        [$user, $token] = $this->createAuthenticatedUser();
        $conversation = $this->createConversation($this->createSite($user), ['last_message_at' => now()]);
        $message = fn (array $attributes) => Message::factory()->create(['conversation_id' => $conversation->id, ...$attributes]);
        $message(['sender_type' => 'visitor', 'text' => 'Old', 'read_at' => now(), 'created_at' => now()->subMinutes(3)]);
        $message(['sender_type' => 'visitor', 'text' => 'Unread', 'read_at' => null, 'created_at' => now()->subMinutes(2)]);
        $message(['sender_type' => 'admin', 'text' => 'Latest', 'read_at' => null, 'created_at' => now()->subMinute()]);

        $this->getJson('/api/v1/admin/conversations', $this->authHeaders($token))
            ->assertOk()
            ->assertJsonPath('data.0.last_message', 'Latest')
            ->assertJsonPath('data.0.unread_count', 1)
            ->assertJsonMissingPath('data.0.visitor_token');
    }

    public function test_list_names_every_site_of_the_admin_for_live_updates(): void
    {
        [$admin, $token] = $this->createAuthenticatedUser();
        $withoutConversations = $this->createSite($admin);
        $this->createSite($this->createUser());

        $this->getJson('/api/v1/admin/conversations', $this->authHeaders($token))
            ->assertOk()
            ->assertJsonPath('data', [])
            ->assertJsonPath('site_ids', [$withoutConversations->id]);
    }
}
