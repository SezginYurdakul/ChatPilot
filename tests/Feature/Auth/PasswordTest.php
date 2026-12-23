<?php

namespace Tests\Feature\Auth;

use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class PasswordTest extends TestCase
{
    public function test_user_can_change_password_and_other_sessions_end(): void
    {
        [$user, $token] = $this->createAuthenticatedUser(['password' => 'old-password']);
        $user->createToken('other device');
        $change = fn (array $data) => $this->patchJson('/api/v1/auth/password', $data, $this->authHeaders($token));
        $new = ['password' => 'new-password', 'password_confirmation' => 'new-password'];

        $change(['current_password' => 'wrong', ...$new])->assertJsonValidationErrors('current_password');
        $change(['current_password' => 'old-password', 'password' => 'short', 'password_confirmation' => 'short'])
            ->assertJsonValidationErrors('password');
        $this->assertTrue(Hash::check('old-password', $user->fresh()->password));

        $change(['current_password' => 'old-password', ...$new])->assertOk();
        $this->assertTrue(Hash::check('new-password', $user->fresh()->password));
        $this->assertSame(['admin'], $user->tokens()->pluck('name')->all());
    }

    public function test_super_admin_can_reset_the_password_of_another_user(): void
    {
        [$superAdmin, $token] = $this->createAuthenticatedSuperAdmin();
        [$user, $userToken] = $this->createAuthenticatedUser();
        $data = ['password' => 'new-password'];

        $this->patchJson("/api/v1/admin/users/{$user->id}/password", $data, $this->authHeaders($token))->assertOk();
        $this->assertTrue(Hash::check('new-password', $user->fresh()->password));
        $this->assertSame(0, $user->tokens()->count());

        $this->patchJson("/api/v1/admin/users/{$superAdmin->id}/password", $data, $this->authHeaders($token))->assertForbidden();
    }

    public function test_admin_cannot_reset_passwords(): void
    {
        [, $token] = $this->createAuthenticatedUser();

        $this->patchJson("/api/v1/admin/users/{$this->createUser()->id}/password", ['password' => 'new-password'], $this->authHeaders($token))
            ->assertForbidden();
    }

    public function test_reset_password_command(): void
    {
        $user = $this->createSuperAdmin();

        $this->artisan('chatpilot:reset-password', ['email' => $user->email, '--password' => 'short'])->assertFailed();
        $this->artisan('chatpilot:reset-password', ['email' => $user->email, '--password' => 'new-password'])->assertSuccessful();
        $this->assertTrue(Hash::check('new-password', $user->fresh()->password));
    }
}
