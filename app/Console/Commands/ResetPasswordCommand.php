<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rules\Password;

class ResetPasswordCommand extends Command
{
    protected $signature = 'chatpilot:reset-password
                            {email : Email of the user}
                            {--password= : New password}';

    protected $description = 'Set a new password for a user and log them out everywhere';

    public function handle(): int
    {
        $user = User::where('email', $this->argument('email'))->first();

        if (! $user) {
            $this->error("No user found with email {$this->argument('email')}.");

            return self::FAILURE;
        }

        $password = $this->option('password') ?? $this->secret('New password');
        $validator = Validator::make(['password' => $password], ['password' => ['required', 'string', Password::defaults()]]);

        if ($validator->fails()) {
            $this->error($validator->errors()->first());

            return self::FAILURE;
        }

        $user->update(['password' => $password]);
        $user->tokens()->delete();

        $this->info("Password changed for {$user->email}.");

        return self::SUCCESS;
    }
}
