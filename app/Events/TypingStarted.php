<?php

namespace App\Events;

use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

/**
 * Broadcast when someone starts typing in a conversation.
 * Shows "typing..." indicator to the other party.
 *
 * Broadcast immediately, like MessageSent: a queued typing event would run after
 * the AI job and reach the widget once the reply is already shown.
 */
class TypingStarted implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(
        public string $conversationId,
        public string $senderType, // 'visitor', 'admin', 'ai'
    ) {}

    public function broadcastOn(): PrivateChannel
    {
        return new PrivateChannel("conversation.{$this->conversationId}");
    }

    public function broadcastWith(): array
    {
        return [
            'sender_type' => $this->senderType,
        ];
    }
}
