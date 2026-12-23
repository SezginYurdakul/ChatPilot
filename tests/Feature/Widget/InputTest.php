<?php

namespace Tests\Feature\Widget;

use App\Models\Message;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class InputTest extends TestCase
{
    public static function origins(): array
    {
        return [
            'exact domain' => ['shop.example', 'https://shop.example', 200],
            'subdomain' => ['shop.example', 'https://www.shop.example', 200],
            'domain saved as url' => ['https://Shop.example/', 'https://shop.example', 200],
            'second domain in list' => ['shop.example, localhost', 'http://localhost:5173', 200],
            'other website' => ['shop.example', 'https://evil.example', 403],
            'lookalike suffix' => ['shop.example', 'https://evilshop.example', 403],
            'lookalike prefix' => ['shop.example', 'https://shop.example.evil.test', 403],
            'opaque origin' => ['shop.example', 'null', 403],
        ];
    }

    #[DataProvider('origins')]
    public function test_site_key_only_works_on_the_sites_own_domains(string $domain, string $origin, int $status): void
    {
        config(['app.url' => 'https://chat.test']);
        $site = $this->createSite($this->createUser(), ['domain' => $domain]);

        $this->getJson('/api/v1/site/config', [...$this->widgetHeaders($site->api_key), 'Origin' => $origin])
            ->assertStatus($status);
    }

    public function test_invalid_conversation_input_is_rejected(): void
    {
        $site = $this->createSite($this->createUser());
        $headers = $this->widgetHeaders($site->api_key, 'token');

        $this->postJson('/api/v1/conversations', ['visitor_name' => str_repeat('a', 101)], $headers)->assertStatus(422);
        $this->postJson('/api/v1/conversations', ['visitor_name' => ['x']], $headers)->assertStatus(422);
        $this->getJson('/api/v1/conversations/not-a-uuid/messages', $headers)->assertForbidden();
    }

    public function test_long_page_url_does_not_block_a_chat(): void
    {
        $site = $this->createSite($this->createUser());

        $id = $this->postJson('/api/v1/conversations', [
            'metadata' => ['page_url' => 'https://shop.example/?q='.str_repeat('a', 5000)],
        ], $this->widgetHeaders($site->api_key))->assertCreated()->json('id');

        $this->assertSame(2048, strlen($site->conversations()->find($id)->metadata['page_url']));
    }

    public function test_after_returns_messages_from_the_same_second(): void
    {
        $this->freezeSecond();
        $site = $this->createSite($this->createUser());
        $conversation = $this->createConversation($site);
        $messages = collect(['a', 'b', 'c'])->map(fn (string $text) => Message::factory()->create([
            'conversation_id' => $conversation->id, 'sender_type' => 'visitor', 'text' => $text, 'created_at' => now(),
        ]));
        $get = fn (string $after) => $this->getJson(
            "/api/v1/conversations/{$conversation->id}/messages?after={$after}",
            $this->widgetHeaders($site->api_key, $conversation->visitor_token),
        )->assertOk()->json('messages.*.text');

        $this->assertSame(['b', 'c'], $get($messages[0]->id));
        $this->assertSame([], $get($messages[2]->id));
        $this->assertSame(['a', 'b', 'c'], $get('not-a-uuid'));
    }
}
