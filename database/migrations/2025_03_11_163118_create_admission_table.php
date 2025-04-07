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
        Schema::create('admission', function (Blueprint $table) {
            $table->integer('id')
                  ->autoIncrement();
            $table->string('student_id', 15);
            $table->dateTime('confirmed_at')
                  ->nullable();
            $table->timestamp('created_at')
                  ->default(DB::raw('CURRENT_TIMESTAMP'));

            $table->foreign('student_id')
                  ->references('user_id')
                  ->on('users')
                  ->cascadeOnDelete();
        });
        Schema::create('admission_reason', function (Blueprint $table) {
            $table->integer('admission_id');
            $table->string('reason');
            
            $table->foreign('admission_id')
                  ->references('id')
                  ->on('admission')
                  ->cascadeOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('admission');
        Schema::dropIfExists('admission_reason');
    }
};
