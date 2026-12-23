<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rules\Password;

class UserController extends Controller
{
    public function index(): JsonResponse
    {
        $users = User::query()
            ->with([
                'assignedSites:id,name',
            ])
            ->orderBy('created_at')
            ->get();

        return response()->json([
            'users' => $users->map(fn (User $user) => $this->serializeUser($user))->values(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => ['required', 'string', Password::defaults()],
            'role' => 'prohibited',
            'site_ids' => 'required|array|min:1',
            'site_ids.*' => 'required|uuid|exists:sites,id',
        ]);

        $user = DB::transaction(function () use ($request) {
            $user = User::create([
                'name' => $request->input('name'),
                'email' => $request->input('email'),
                'password' => $request->input('password'),
                'role' => User::ROLE_ADMIN,
            ]);

            $user->assignedSites()->sync($request->input('site_ids', []));

            return $user;
        });

        $user->load([
            'assignedSites:id,name',
        ]);

        return response()->json([
            'user' => $this->serializeUser($user),
        ], 201);
    }

    /**
     * Set a new password for a user who lost theirs, and log them out everywhere.
     */
    public function resetPassword(Request $request, User $user): JsonResponse
    {
        if ($request->user()->id === $user->id) {
            return response()->json([
                'error' => 'forbidden',
                'message' => 'Use "Change password" for your own account.',
            ], 403);
        }

        $request->validate([
            'password' => ['required', 'string', Password::defaults()],
        ]);

        $user->update(['password' => $request->input('password')]);
        $user->tokens()->delete();

        return response()->json([
            'message' => 'Password reset successfully.',
        ]);
    }

    public function destroy(Request $request, User $user): JsonResponse
    {
        if ($request->user()->id === $user->id) {
            return response()->json([
                'error' => 'forbidden',
                'message' => 'You cannot delete yourself.',
            ], 403);
        }

        DB::transaction(function () use ($user) {
            $user->assignedSites()->detach();
            $user->delete();
        });

        return response()->json([
            'message' => 'User deleted successfully.',
        ]);
    }

    private function serializeUser(User $user): array
    {
        $sites = $user->assignedSites
            ->map(fn ($site) => [
                'id' => $site->id,
                'name' => $site->name,
            ])
            ->values()
            ->all();

        return array_merge($user->toArray(), [
            'sites' => $sites,
        ]);
    }
}
