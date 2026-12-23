<?php

namespace Tests\Unit\Services;

use App\Services\Ai\ClaudeProvider;
use Illuminate\Http\Client\Request;
use Illuminate\Support\Facades\Http;
use RuntimeException;
use Tests\TestCase;

class ClaudeProviderTest extends TestCase
{
    public function test_sends_a_valid_request_and_returns_only_the_text(): void
    {
        Http::fake(['api.anthropic.com/*' => Http::response([
            'content' => [
                ['type' => 'thinking', 'thinking' => '', 'signature' => 'x'],
                ['type' => 'text', 'text' => 'Hello!'],
            ],
            'stop_reason' => 'end_turn',
            'usage' => ['input_tokens' => 12, 'output_tokens' => 3],
        ])]);

        $result = (new ClaudeProvider('secret-key'))->chat('Current', [
            ['role' => 'assistant', 'content' => 'History can start mid-conversation'],
            ['role' => 'user', 'content' => 'Earlier'],
            ['role' => 'assistant', 'content' => ''],
        ], 'Be brief.');

        $this->assertSame([
            'text' => 'Hello!',
            'prompt_tokens' => 12,
            'completion_tokens' => 3,
            'model' => 'claude-opus-5-6',
        ], $result);

        Http::assertSent(fn (Request $request) => $request->hasHeader('x-api-key', 'secret-key')
            && $request->hasHeader('anthropic-version')
            && $request['system'] === 'Be brief.'
            && $request['messages'] === [
                ['role' => 'user', 'content' => 'Earlier'],
                ['role' => 'user', 'content' => 'Current'],
            ]);
    }

    public function test_refusal_is_treated_as_a_failure(): void
    {
        Http::fake(['*' => Http::response(['content' => [], 'stop_reason' => 'refusal'])]);

        $this->expectException(RuntimeException::class);

        (new ClaudeProvider('key'))->chat('Hi', [], 'Be brief.');
    }
}
