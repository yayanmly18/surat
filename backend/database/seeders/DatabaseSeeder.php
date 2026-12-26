<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        if (! app()->environment('local')) {
            $this->command?->warn('Local demo accounts are only seeded when APP_ENV=local.');

            return;
        }

        $this->call(LocalDemoUsersSeeder::class);
    }
}
