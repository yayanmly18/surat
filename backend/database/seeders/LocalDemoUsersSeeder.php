<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use RuntimeException;

class LocalDemoUsersSeeder extends Seeder
{
    public function run(): void
    {
        $adminPassword = (string) env('DEMO_ADMIN_PASSWORD');
        $studentPassword = (string) env('DEMO_STUDENT_PASSWORD');

        if ($adminPassword === '' || $studentPassword === '') {
            throw new RuntimeException('Set DEMO_ADMIN_PASSWORD and DEMO_STUDENT_PASSWORD in the local .env first.');
        }

        User::updateOrCreate(['email' => 'admin.persuratan@example.com'], [
            'name' => 'Admin Persuratan Teknik Lingkungan',
            'npm' => null,
            'study_program' => null,
            'role' => 'admin',
            'password' => Hash::make($adminPassword),
            'email_verified_at' => now(),
        ]);

        User::updateOrCreate(['email' => 'yayan.mulyana@example.com'], [
            'name' => 'Yayan Mulyana',
            'npm' => '2310631170057',
            'study_program' => 'Teknik Lingkungan',
            'role' => 'student',
            'password' => Hash::make($studentPassword),
            'email_verified_at' => now(),
        ]);
    }
}
