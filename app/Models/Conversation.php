<?php

namespace App\Models;

use App\Events\ConversationUpdated;
use App\Events\MessageSent;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Conversation extends Model
{
    use HasFactory, HasUuids;

    protected $fillable = [
        'site_id',
        'visitor_token',
        'visitor_name',
        'status',
        'metadata',
        'last_message_at',
        'rating',
    ];

    protected $hidden = [
        'visitor_token',
    ];

    protected function casts(): array
    {
        return [
            'metadata' => 'array',
            'last_message_at' => 'datetime',
            'rating' => 'integer',
        ];
    }

    /**
     * Change the status, leave a system message in the chat if one is given, and tell both sides.
     * Does nothing when the conversation already has this status.
     */
    public function changeStatus(string $status, ?string $systemMessage = null): void
    {
        // One atomic update, so two requests at the same time don't both leave a message
        $changed = static::whereKey($this->getKey())->where('status', '!=', $status)->update(['status' => $status]);
        $this->refresh();

        if (! $changed) {
            return;
        }

        if ($systemMessage !== null) {
            $message = $this->messages()->create([
                'sender_type' => 'system',
                'text' => $systemMessage,
                'created_at' => now(),
            ]);

            rescue(fn () => MessageSent::dispatch($message));
        }

        rescue(fn () => ConversationUpdated::dispatch($this));
    }

    public function site(): BelongsTo
    {
        return $this->belongsTo(Site::class);
    }

    public function messages(): HasMany
    {
        return $this->hasMany(Message::class);
    }

    public function aiLogs(): HasMany
    {
        return $this->hasMany(AiLog::class);
    }
}
