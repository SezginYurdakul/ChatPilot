<?php

namespace App\Jobs;

use App\Events\MessageTranslated;
use App\Models\Message;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldBeUnique;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use RuntimeException;
use Stichoza\GoogleTranslate\GoogleTranslate;

/**
 * Async queue job that stores translated variants in message.translations.
 * It never overwrites the original message text.
 */
class TranslateMessage implements ShouldBeUnique, ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $tries = 2;

    public int $timeout = 15;

    public int $uniqueFor = 120;

    public function __construct(
        public Message $message,
        public string $targetLanguage,
    ) {
        $this->onQueue('translations');
    }

    /**
     * Queue a translation while a conversation is being viewed. Clients poll, so
     * skip messages that can't be translated or that failed a short while ago.
     */
    public static function dispatchIfMissing(Message $message, string $targetLanguage): void
    {
        $source = strtolower(trim((string) $message->language));

        if ($source === $targetLanguage
            || ! in_array($source, config('chatpilot.translation.allowed_languages', []), true)
            || ! empty($message->translations[$targetLanguage])
            || Cache::has(self::failureKey($message, $targetLanguage))) {
            return;
        }

        self::dispatch($message, $targetLanguage);
    }

    private static function failureKey(Message $message, string $targetLanguage): string
    {
        return "translation_failed:{$message->id}:{$targetLanguage}";
    }

    public function uniqueId(): string
    {
        return "{$this->message->id}:{$this->targetLanguage}";
    }

    public function handle(): void
    {
        try {
            $allowedLanguages = config('chatpilot.translation.allowed_languages', []);
            $targetLanguage = strtolower(trim($this->targetLanguage));
            $sourceLanguage = strtolower(trim((string) ($this->message->language ?? '')));

            // Translate only for explicitly supported language pairs.
            if (! in_array($targetLanguage, $allowedLanguages, true)) {
                return;
            }

            // Never auto-detect another language; if source is unknown, keep original.
            if ($sourceLanguage === '' || ! in_array($sourceLanguage, $allowedLanguages, true)) {
                return;
            }

            if ($sourceLanguage === $targetLanguage) {
                return;
            }

            $translated = $this->translate($sourceLanguage, $targetLanguage);

            if (! $translated) {
                throw new RuntimeException('Translation service returned no text.');
            }

            $translations = $this->message->translations ?? [];
            $translations[$targetLanguage] = $translated;

            $this->message->update([
                'translations' => $translations,
            ]);

            // An identical text ("OK", a name) is stored so it isn't requested again, but there is nothing to show
            if ($translated !== $this->message->text) {
                MessageTranslated::dispatch($this->message);
            }
        } catch (\Throwable $e) {
            Cache::put(self::failureKey($this->message, $this->targetLanguage), true, now()->addMinutes(10));

            Log::warning('Message translation failed', [
                'message_id' => $this->message->id,
                'target_language' => $this->targetLanguage,
                'error' => $e->getMessage(),
            ]);
        }
    }

    /**
     * Use the official Cloud Translation API when a key is configured,
     * otherwise the free, unofficial Google Translate client.
     */
    private function translate(string $source, string $target): ?string
    {
        if ($apiKey = config('chatpilot.translation.google_api_key')) {
            return Http::timeout(10)
                ->withHeaders(['X-Goog-Api-Key' => $apiKey])
                ->post('https://translation.googleapis.com/language/translate/v2', [
                    'q' => $this->message->text,
                    'source' => $source,
                    'target' => $target,
                    'format' => 'text',
                ])
                ->throw()
                ->json('data.translations.0.translatedText');
        }

        return $this->makeTranslator($target)
            ->setSource($source)
            ->translate($this->message->text);
    }

    /**
     * Create a translator instance.
     * Extracted for deterministic unit testing.
     */
    protected function makeTranslator(string $targetLanguage): GoogleTranslate
    {
        return new GoogleTranslate($targetLanguage);
    }
}
