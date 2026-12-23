<?php

namespace Tests\Feature\Widget;

use App\Events\VisitorStatusChanged;
use App\Support\VisitorPresence;
use Illuminate\Support\Facades\Event;
use Tests\TestCase;

class PresenceTest extends TestCase
{
    public function test_visitor_status_is_broadcast_only_when_it_changes(): void
    {
        Event::fake([VisitorStatusChanged::class]);
        $site = $this->createSite($this->createUser());
        $conversation = $this->createConversation($site);
        $headers = $this->widgetHeaders($site->api_key, $conversation->visitor_token);
        $url = "/api/v1/conversations/{$conversation->id}";

        $this->postJson("{$url}/heartbeat", [], $headers)->assertOk();
        $this->postJson("{$url}/heartbeat", [], $headers)->assertOk();
        $this->assertTrue(VisitorPresence::isOnline($conversation->id));
        Event::assertDispatchedTimes(VisitorStatusChanged::class, 1);

        $this->postJson("{$url}/offline", [], $headers)->assertOk();
        $this->postJson("{$url}/offline", [], $headers)->assertOk();
        $this->assertFalse(VisitorPresence::isOnline($conversation->id));
        Event::assertDispatchedTimes(VisitorStatusChanged::class, 2);
    }
}
