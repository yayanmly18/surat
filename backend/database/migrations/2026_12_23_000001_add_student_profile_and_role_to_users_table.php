<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('npm', 32)->nullable()->unique()->after('email');
            $table->string('study_program')->nullable()->after('npm');
            $table->string('role', 20)->default('student')->index()->after('study_program');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropIndex(['role']);
            $table->dropUnique(['npm']);
            $table->dropColumn(['role', 'study_program', 'npm']);
        });
    }
};
