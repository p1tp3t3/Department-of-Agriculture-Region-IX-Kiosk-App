<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('referral', function (Blueprint $table) {
            $table->id();
            $table->string('faculty_id', 15);
            $table->string('referred_student_id', 15);
            $table->text('reason_description');
            $table->timestamp('created_at')
                  ->default(DB::raw('CURRENT_TIMESTAMP'));
                  
            $table->foreign('faculty_id')
                  ->references('user_id')
                  ->on('users');
            $table->foreign('referred_student_id')
                  ->references('user_id')
                  ->on('users');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('referral');
    }
};
