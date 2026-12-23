<?php

namespace Tests\Feature;

use App\Events\AdminStatusChanged;
use App\Events\MessageRead;
use App\Events\NewConversation;
use Illuminate\Broadcasting\PrivateChannel;
use Tests\TestCase;

class BroadcastAuthTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();

        config([
            'broadcasting.default' => 'reverb',
            'broadcasting.connections.reverb.key' => 'key',
            'broadcasting.connections.reverb.secret' => 'secret',
            'broadcasting.connections.reverb.app_id' => 'app',
        ]);

        // Channel rules are registered on the driver that is active at boot
        require base_path('routes/channels.php');
    }

    public function test_conversation_data_uses_private_channels(): void
    {
        $conversation = $this->createConversation($this->createSite($this->createUser()));

        $this->assertInstanceOf(PrivateChannel::class, (new NewConversation($conversation))->broadcastOn());
        $this->assertInstanceOf(PrivateChannel::class, (new MessageRead($conversation->id, 'now'))->broadcastOn());
        $this->assertSame('site.1', (new AdminStatusChanged('1', true))->broadcastOn()->name);
    }

    public function test_visitor_can_only_listen_to_their_own_conversation(): void
    {
        $site = $this->createSite($this->createUser());
        $own = $this->createConversation($site);
        $other = $this->createConversation($site);
        $headers = $this->widgetHeaders($site->api_key, $own->visitor_token);
        $auth = fn ($conversation, $channel) => $this->postJson("/api/v1/conversations/{$conversation->id}/broadcasting/auth", [
            'socket_id' => '123.456',
            'channel_name' => $channel,
        ], $headers);

        $expected = 'key:'.hash_hmac('sha256', "123.456:private-conversation.{$own->id}", 'secret');
        $auth($own, "private-conversation.{$own->id}")->assertOk()->assertJsonPath('auth', $expected);

        $auth($own, "private-conversation.{$other->id}")->assertForbidden();
        $auth($own, "private-admin.site.{$site->id}")->assertForbidden();
        $auth($other, "private-conversation.{$other->id}")->assertForbidden();
    }

    public function test_admin_can_only_listen_to_assigned_sites(): void
    {
        [$admin, $token] = $this->createAuthenticatedUser();
        $ownSite = $this->createSite($admin);
        $otherSite = $this->createSite($this->createUser());
        $auth = fn (string $channel, array $headers) => $this->postJson('/api/v1/admin/broadcasting/auth', [
            'socket_id' => '123.456',
            'channel_name' => $channel,
        ], $headers);
        $headers = $this->authHeaders($token);

        $auth("private-admin.site.{$ownSite->id}", ['Accept' => 'application/json'])->assertUnauthorized();
        $auth("private-admin.site.{$ownSite->id}", $headers)->assertOk();
        $auth("private-conversation.{$this->createConversation($ownSite)->id}", $headers)->assertOk();
        $auth("private-admin.site.{$otherSite->id}", $headers)->assertForbidden();
        $auth("private-conversation.{$this->createConversation($otherSite)->id}", $headers)->assertForbidden();
    }
}
