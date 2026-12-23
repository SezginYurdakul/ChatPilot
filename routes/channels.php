<?php

use App\Models\Conversation;
use App\Models\User;
use Illuminate\Support\Facades\Broadcast;

/*
|--------------------------------------------------------------------------
| Broadcast Channel Authorization (admin panel)
|--------------------------------------------------------------------------
|
| private conversation.{id}   — Messages of one conversation. Visitors are
|                               authorized by Widget\BroadcastAuthController.
| private admin.site.{siteId} — Notifications for the admins of a site.
| public  site.{siteId}       — Admin online/offline status for the widget.
|                               Never send conversation data here.
|
*/

Broadcast::channel('conversation.{conversationId}', function (User $user, string $conversationId) {
    $siteId = Conversation::whereKey($conversationId)->value('site_id');

    return $siteId !== null && $user->accessibleSiteIds()->contains($siteId);
});

Broadcast::channel('admin.site.{siteId}', function (User $user, string $siteId) {
    return $user->accessibleSiteIds()->contains($siteId);
});
