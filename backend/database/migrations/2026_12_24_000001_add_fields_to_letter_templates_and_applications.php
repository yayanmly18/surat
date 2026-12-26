<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('letter_templates', function (Blueprint $table) {
            $table->json('fields')->nullable();
        });
        Schema::table('applications', function (Blueprint $table) {
            $table->json('input_data')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('applications', fn (Blueprint $table) => $table->dropColumn('input_data'));
        Schema::table('letter_templates', fn (Blueprint $table) => $table->dropColumn('fields'));
    }
};
