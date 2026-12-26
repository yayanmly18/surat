<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;

class CreateAdminUser extends Command
{
    protected $signature = 'app:admin:create';

    protected $description = 'Create or update an administrator account from the command line';

    public function handle(): int
    {
        $name = trim((string) $this->ask('Nama administrator'));
        $email = mb_strtolower(trim((string) $this->ask('Email administrator')));
        if ($name === '' || mb_strlen($name) > 120 || ! filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $this->error('Nama wajib diisi (maksimal 120 karakter) dan email harus valid.');

            return self::FAILURE;
        }

        $user = User::where('email', $email)->first();

        if ($user && ! $user->isAdmin()) {
            $this->error('Email tersebut sudah dipakai akun mahasiswa. Gunakan email admin yang berbeda.');

            return self::FAILURE;
        }

        $password = $this->secret('Kata sandi admin (minimal 12 karakter)');
        if (strlen((string) $password) < 12) {
            $this->error('Kata sandi harus memiliki minimal 12 karakter.');

            return self::FAILURE;
        }
        if (! hash_equals((string) $password, (string) $this->secret('Ulangi kata sandi admin'))) {
            $this->error('Konfirmasi kata sandi tidak cocok.');

            return self::FAILURE;
        }

        $user ??= new User();
        $user->forceFill([
            'name' => $name,
            'email' => $email,
            'npm' => null,
            'study_program' => null,
            'role' => 'admin',
            'password' => Hash::make($password),
            'email_verified_at' => now(),
        ])->save();

        $this->info("Akun admin {$email} siap digunakan.");

        return self::SUCCESS;
    }
}
