<?php

namespace App\Events;

use App\Models\Conversation;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

/**
 * Broadcast when a new conversation is created.
 * Notifies the admin panel so it can show the new conversation in the list.
 */
class NewConversation implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(
        public Conversation $conversation,
    ) {}

    /**
     * Broadcast on the site's admin channel.
     */
    public function broadcastOn(): PrivateChannel
    {
        return new PrivateChannel("admin.site.{$this->conversation->site_id}");
    }

    /**
     * Only a refresh signal: the admin panel loads the details from the API.
     */
    public function broadcastWith(): array
    {
        return [
            'site_id' => $this->conversation->site_id,
        ];
    }
}
