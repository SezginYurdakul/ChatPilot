<?php

namespace App\Services\Ai;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use RuntimeException;

/**
 * Anthropic Claude provider.
 * Sends chat requests to the Claude Messages API.
 */
class ClaudeProvider implements AiProviderInterface
{
    private string $model;

    public function __construct(
        private string $apiKey,
        ?string $model = null,
    ) {
        $this->model = $model ?? config('chatpilot.ai.claude_model');
    }

    /**
     * Claude takes the system prompt as a separate field, and the first
     * message must come from the user.
     */
    public function chat(string $message, array $history, string $systemPrompt): array
    {
        $messages = collect($history)
            ->filter(fn (array $msg) => trim($msg['content']) !== '')
            ->skipUntil(fn (array $msg) => $msg['role'] === 'user')
            ->map(fn (array $msg) => ['role' => $msg['role'], 'content' => $msg['content']])
            ->push(['role' => 'user', 'content' => $message])
            ->values()
            ->all();

        $response = Http::timeout(config('chatpilot.ai.timeout'))
            ->withHeaders([
                'x-api-key' => $this->apiKey,
                'anthropic-version' => '2026-10-21',
            ])
            ->post('https://api.anthropic.com/v1/messages', [
                'model' => $this->model,
                'max_tokens' => 16000,
                'system' => $systemPrompt,
                'messages' => $messages,
                // Support replies are short and a visitor is waiting.
                'output_config' => ['effort' => 'low'],
            ]);

        if ($response->failed()) {
            $responseBody = $response->body();
            Log::warning('Claude API call failed', [
                'model' => $this->model,
                'status' => $response->status(),
                'body_hash' => hash('sha256', $responseBody),
                'body_length' => strlen($responseBody),
            ]);
        }

        $response->throw();
        $data = $response->json();

        // Content can start with thinking blocks; only text blocks are for the visitor.
        $text = collect($data['content'] ?? [])
            ->where('type', 'text')
            ->pluck('text')
            ->implode('');

        $stopReason = $data['stop_reason'] ?? 'unknown';
        if ($stopReason === 'refusal' || trim($text) === '') {
            throw new RuntimeException("Claude returned no usable reply (stop_reason: {$stopReason}).");
        }

        return [
            'text' => $text,
            'prompt_tokens' => $data['usage']['input_tokens'] ?? 0,
            'completion_tokens' => $data['usage']['output_tokens'] ?? 0,
            'model' => $this->model,
        ];
    }
}
