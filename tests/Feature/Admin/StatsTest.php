<?php

namespace Tests\Feature\Admin;

use App\Models\Message;
use Tests\TestCase;

class StatsTest extends TestCase
{
    public function test_get_stats(): void
    {
        [$user, $token] = $this->createAuthenticatedSuperAdmin();
        $site = $this->createSite($user);
        $conversation = $this->createConversation($site);

        Message::factory()->count(3)->create([
            'conversation_id' => $conversation->id,
            'sender_type' => 'visitor',
        ]);

        Message::factory()->create([
            'conversation_id' => $conversation->id,
            'sender_type' => 'ai',
        ]);

        $response = $this->getJson('/api/v1/admin/stats', $this->authHeaders($token));

        $response->assertOk()
            ->assertJsonStructure([
                'total_conversations',
                'total_messages',
                'ai_messages_count',
                'avg_response_time',
                'conversations_by_day',
                'server_errors_count',
                'server_error_rate_percent',
                'job_failures_count',
                'job_failure_rate_percent',
            ])
            ->assertJsonPath('total_conversations', 1)
            ->assertJsonPath('total_messages', 4)
            ->assertJsonPath('ai_messages_count', 1);
    }

    public function test_get_stats_with_period_filter(): void
    {
        [$user, $token] = $this->createAuthenticatedSuperAdmin();
        $site = $this->createSite($user);

        // Conversation within 7 days
        $this->createConversation($site, ['created_at' => now()->subDays(3)]);
        // Conversation older than 7 days but within 30 days
        $this->createConversation($site, ['created_at' => now()->subDays(15)]);

        // 7d should only show 1
        $response = $this->getJson('/api/v1/admin/stats?period=7d', $this->authHeaders($token));
        $response->assertOk()
            ->assertJsonPath('total_conversations', 1);

        // 30d should show 2
        $response = $this->getJson('/api/v1/admin/stats?period=30d', $this->authHeaders($token));
        $response->assertOk()
            ->assertJsonPath('total_conversations', 2);
    }

    public function test_super_admin_stats_include_all_sites_data(): void
    {
        [$user, $token] = $this->createAuthenticatedSuperAdmin();
        $ownSite = $this->createSite($user);
        $this->createConversation($ownSite);

        $otherUser = $this->createUser();
        $otherSite = $this->createSite($otherUser);
        $this->createConversation($otherSite);

        $response = $this->getJson('/api/v1/admin/stats', $this->authHeaders($token));

        $response->assertOk()
            ->assertJsonPath('total_conversations', 2);
    }

    public function test_stats_requires_authentication(): void
    {
        $response = $this->getJson('/api/v1/admin/stats');

        $response->assertStatus(401);
    }

    public function test_admin_cannot_access_stats(): void
    {
        $superAdmin = $this->createSuperAdmin();
        $admin = $this->createUser();
        $site = $this->createSite($superAdmin);
        $admin->assignedSites()->attach($site->id);
        $this->createConversation($site);
        $token = $admin->createToken('admin')->plainTextToken;

        $response = $this->getJson('/api/v1/admin/stats', $this->authHeaders($token));

        $response->assertStatus(403);
    }

    public function test_rating_stats(): void
    {
        $this->travelTo('2026-06-15 12:00:00');
        [$user, $token] = $this->createAuthenticatedSuperAdmin();
        $shop = $this->createSite($user, ['name' => 'Shop']);
        $blog = $this->createSite($user, ['name' => 'Blog']);
        $rate = fn ($site, $name, $rating, $daysAgo, $status = 'closed') => $this->createConversation($site, [
            'visitor_name' => $name, 'rating' => $rating, 'status' => $status, 'created_at' => now()->subDays($daysAgo),
        ]);

        $rate($shop, 'Ada', 5, 3);
        $rate($shop, ' ada ', 2, 1, 'archived');
        $rate($blog, 'Ada', 4, 2);
        $rate($shop, null, 5, 1, 'active'); // rated, then reopened by an admin
        $rate($shop, 'Bob', null, 1);
        $rate($shop, 'Bob', null, 1, 'active');
        $rate($shop, 'Eve', 3, 10); // previous period
        $rate($shop, 'Eve', 1, 20); // before that

        $ratings = $this->getJson('/api/v1/admin/stats?period=7d', $this->authHeaders($token))->assertOk()->json('ratings');

        $this->assertSame(4, $ratings['count']);
        $this->assertEquals(4, $ratings['average']);
        $this->assertEquals(3, $ratings['previous_average']);
        $this->assertSame(75, $ratings['satisfied_percent']);
        $this->assertSame(5, $ratings['ended_conversations']);
        $this->assertSame(80, $ratings['response_rate_percent']);
        $this->assertSame([5 => 2, 4 => 1, 3 => 0, 2 => 1, 1 => 0], array_column($ratings['distribution'], 'count', 'rating'));

        $this->assertCount(8, $ratings['trend']);
        $trend = array_column($ratings['trend'], null, 'from');
        $this->assertEquals(['from' => '2026-06-14', 'to' => '2026-06-14', 'count' => 2, 'average' => 3.5], $trend['2026-06-14']);
        $this->assertNull($trend['2026-06-15']['average']);

        $visitors = collect($ratings['visitors']);
        $this->assertCount(3, $visitors);
        $ada = $visitors->where('site', 'Shop')->firstWhere('count', 2);
        $this->assertEquals([3.5, 2, '2026-06-14T12:00:00+00:00'], [$ada['average'], $ada['lowest'], $ada['last_chat_at']]);
        $this->assertSame('Ada', $visitors->firstWhere('site', 'Blog')['name']);
        $this->assertNull($visitors->where('site', 'Shop')->firstWhere('count', 1)['name']);
    }

    public function test_rating_trend_is_weekly_for_90_days_and_covers_every_rating(): void
    {
        $this->travelTo('2026-06-15 12:00:00');
        [$user, $token] = $this->createAuthenticatedSuperAdmin();
        $site = $this->createSite($user);
        foreach ([0, 6, 7, 45, 89] as $daysAgo) {
            $this->createConversation($site, ['rating' => 4, 'status' => 'closed', 'created_at' => now()->subDays($daysAgo)]);
        }

        $ratings = $this->getJson('/api/v1/admin/stats?period=90d', $this->authHeaders($token))->assertOk()->json('ratings');

        $this->assertCount(13, $ratings['trend']);
        $this->assertSame(5, array_sum(array_column($ratings['trend'], 'count')));
        $this->assertSame('2026-06-15', $ratings['trend'][12]['to']);
    }

    public function test_rating_stats_without_ratings(): void
    {
        [, $token] = $this->createAuthenticatedSuperAdmin();

        $this->getJson('/api/v1/admin/stats', $this->authHeaders($token))
            ->assertOk()
            ->assertJsonPath('ratings.count', 0)
            ->assertJsonPath('ratings.average', null)
            ->assertJsonPath('ratings.previous_average', null)
            ->assertJsonPath('ratings.response_rate_percent', 0)
            ->assertJsonPath('ratings.visitors', []);
    }
}
