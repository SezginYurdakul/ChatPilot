<?php

namespace App\Http\Controllers\Api\V1\Widget;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Broadcast;

class BroadcastAuthController extends Controller
{
    /**
     * Sign a visitor's subscription to the private channel of their own conversation.
     * ValidateVisitorToken has already checked that the conversation belongs to them.
     *
     * POST /api/v1/conversations/{conversation}/broadcasting/auth
     * Header: X-Visitor-Token
     */
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'socket_id' => 'required|string',
            'channel_name' => 'required|string',
        ]);

        $conversation = $request->attributes->get('conversation');

        if ($request->input('channel_name') !== "private-conversation.{$conversation->id}") {
            abort(403, 'You do not have access to this channel.');
        }

        return response()->json(Broadcast::driver()->validAuthenticationResponse($request, true));
    }
}
