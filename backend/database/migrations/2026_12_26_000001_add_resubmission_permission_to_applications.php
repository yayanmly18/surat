<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('applications', function (Blueprint $table) {
            $table->boolean('resubmission_allowed')->default(false)->after('rejection_reason');
            $table->timestamp('resubmission_used_at')->nullable()->after('resubmission_allowed');
        });
    }

    public function down(): void
    {
        Schema::table('applications', function (Blueprint $table) {
            $table->dropColumn(['resubmission_allowed', 'resubmission_used_at']);
        });
    }
};
