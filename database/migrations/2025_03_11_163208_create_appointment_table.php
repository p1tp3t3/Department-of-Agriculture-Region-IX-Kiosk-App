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
        Schema::create('appointment', function (Blueprint $table) {
            $table->integer('id')
                  ->autoIncrement();
            $table->string('user_id', 15);
            $table->timestamp('date_time_appoint');
            $table->text('description');
            $table->timestamp('canceled_at')
                  ->nullable();
            $table->timestamp('created_at')
                  ->default(DB::raw("CURRENT_TIMESTAMP"));
            $table->foreign('user_id')
                  ->references('user_id')
                  ->on('users')
                  ->cascadeOnDelete();
        });
        Schema::create('appointment_request', function (Blueprint $table) {
            $table->integer('id')
                  ->autoIncrement();
            $table->string('user_id', 15)
                  ->nullable();
            $table->integer('appointment_id')
                  ->nullable();
            $table->enum('request_type', ['schedule', 'reschedule', 'cancel'])
                  ->nullable();
            $table->dateTime('date_time_appoint');
            $table->text('description');
            $table->dateTime('confirmed_at')
                  ->nullable();
            $table->timestamp('created_at')
                  ->default(DB::raw("CURRENT_TIMESTAMP"));
                  
            $table->foreign('user_id')
                  ->references('user_id')
                  ->on('users')
                  ->cascadeOnDelete();
            $table->foreign('appointment_id')
                  ->references('id')
                  ->on('appointment')
                  ->cascadeOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('appointment');
        Schema::dropIfExists('appointment_request');
    }
};
