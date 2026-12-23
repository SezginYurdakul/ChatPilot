<?php

namespace App\Jobs;

use App\Events\MessageSent;
use App\Events\TypingStarted;
use App\Models\AiLog;
use App\Models\Conversation;
use App\Services\AiService;
use App\Support\AdminPresence;
use DateTimeInterface;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Http\Client\RequestException;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\Middleware\RateLimited;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Throwable;

/**
 * Async queue job that generates an AI response for a conversation.
 * Dispatched when a visitor sends a message and the admin is offline.
 *
 * Flow:
 * 1. Broadcast "AI is typing..." to the widget
 * 2. Build conversation history from recent messages
 * 3. Call the AI provider (Gemini, OpenAI, etc.)
 * 4. Save the AI response as a new message
 * 5. Log token usage for analytics
 * 6. Broadcast the AI message to the widget
 */
class ProcessAiResponse implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    // Waiting for the rate limit is not a failure: retryUntil() bounds that, and only errors count here.
    public int $maxExceptions = 3;

    // Longer than chatpilot.ai.timeout, so a slow provider fails in handle() instead of killing the worker.
    public int $timeout = 45;

    public bool $failOnTimeout = true;

    public array $backoff = [3, 10];

    public function __construct(
        public Conversation $conversation,
    ) {
        // Own queue and worker, so slow providers don't hold up translations and broadcasts
        $this->onQueue('ai');
    }

    public function retryUntil(): DateTimeInterface
    {
        return now()->addMinutes(3);
    }

    /**
     * Execute the job: call AI provider and save the response.
     */
    public function handle(AiService $aiService): void
    {
        $conversation = $this->conversation;
        $site = $conversation->site;

        // An admin came online while this job was waiting for a retry: leave the reply to them.
        if ($this->attempts() > 1 && AdminPresence::isOnline((string) $site->id)) {
            return;
        }

        if ($conversation->status === 'closed') {
            return;
        }

        // Show "AI is typing..." indicator in the widget. A failed broadcast must not block the reply.
        rescue(fn () => TypingStarted::dispatch($conversation->id, 'ai'));

        $systemPrompt = $site->ai_system_prompt
            ?? 'You are a helpful customer support assistant. Be concise and friendly.';

        // Inject visitor name into system prompt so AI can greet by name
        if ($conversation->visitor_name) {
            // Visitors choose this text themselves: keep it on one line
            $systemPrompt .= "\n\nThe visitor's name is: ".Str::squish($conversation->visitor_name);
        }

        // Get the latest visitor message to send to the AI
        $lastMessage = $conversation->messages()
            ->where('sender_type', 'visitor')
            ->latest('created_at')
            ->latest('id')
            ->first();

        if (! $lastMessage) {
            return;
        }

        $history = $aiService->buildHistory($site, $conversation, $lastMessage);

        $startTime = microtime(true);
        $error = null;

        try {
            $provider = $aiService->resolve($site);
            $result = $provider->chat($lastMessage->text, $history, $systemPrompt);

            // The conversation may have ended while the provider was answering
            if ($conversation->refresh()->status !== 'closed') {
                // Save the AI response as a message in the conversation
                $aiMessage = $conversation->messages()->create([
                    'sender_type' => 'ai',
                    'text' => $result['text'],
                    'created_at' => now(),
                ]);

                $conversation->update(['last_message_at' => now()]);

                // Broadcast the AI message to the widget in real-time
                rescue(fn () => MessageSent::dispatch($aiMessage));
            }
        } catch (Throwable $e) {
            // Let transient provider issues retry (429/5xx) instead of immediate fallback.
            if ($e instanceof RequestException) {
                $status = $e->response?->status();
                if ($status === 429 || ($status !== null && $status >= 500)) {
                    throw $e;
                }
            }

            $error = $e->getMessage();
            $result = ['prompt_tokens' => 0, 'completion_tokens' => 0, 'model' => 'unknown'];

            Log::error('AI response failed', [
                'conversation_id' => $conversation->id,
                'site_id' => $site->id,
                'provider' => $site->ai_provider,
                'error' => $error,
                'attempt' => $this->attempts(),
            ]);

            $this->sendFallbackMessage();
        }

        $responseTimeMs = (int) ((microtime(true) - $startTime) * 1000);

        // Log AI usage for analytics and cost tracking
        AiLog::create([
            'conversation_id' => $conversation->id,
            'site_id' => $site->id,
            'provider' => $site->ai_provider,
            'model' => $result['model'],
            'prompt_tokens' => $result['prompt_tokens'],
            'completion_tokens' => $result['completion_tokens'],
            'response_time_ms' => $responseTimeMs,
            'error' => $error,
            'created_at' => now(),
        ]);
    }

    /**
     * All retries are used up (provider kept failing, or the rate limit never cleared).
     */
    public function failed(?Throwable $e): void
    {
        $this->sendFallbackMessage();

        AiLog::create([
            'conversation_id' => $this->conversation->id,
            'site_id' => $this->conversation->site_id,
            'provider' => $this->conversation->site->ai_provider,
            'model' => 'unknown',
            'prompt_tokens' => 0,
            'completion_tokens' => 0,
            'response_time_ms' => 0,
            'error' => $e?->getMessage() ?? 'Unknown error',
            'created_at' => now(),
        ]);
    }

    /**
     * Tell the visitor that no AI reply is coming, so they aren't left waiting.
     */
    private function sendFallbackMessage(): void
    {
        if ($this->conversation->refresh()->status === 'closed') {
            return;
        }

        $message = $this->conversation->messages()->create([
            'sender_type' => 'ai',
            'text' => 'Sorry, I am currently unavailable. An admin will respond shortly.',
            'created_at' => now(),
        ]);

        rescue(fn () => MessageSent::dispatch($message));
    }

    /**
     * Rate limit AI requests to prevent abuse and API cost overruns.
     * The limit (per site) is chatpilot.ai.max_requests_per_minute.
     */
    public function middleware(): array
    {
        return [
            new RateLimited('ai-response'),
        ];
    }
}
