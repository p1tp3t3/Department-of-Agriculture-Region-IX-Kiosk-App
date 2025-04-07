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
        Schema::create('violation', function (Blueprint $table) {
            $table->integer('id')
                  ->autoIncrement();
            $table->string('violation_name');
            $table->text('description');
            $table->enum('offense_status', ['major', 'minor']);
            $table->timestamp('created_at')
                  ->default(DB::raw("CURRENT_TIMESTAMP"));
        });
        Schema::create('complaint_violation', function (Blueprint $table) {
            $table->integer('complaint_case_number');
            $table->integer('violation_id');
            $table->timestamp('created_at')
                  ->default(DB::raw("CURRENT_TIMESTAMP"));

            $table->foreign('complaint_case_number')
                  ->references('case_number')
                  ->on('complaint')
                  ->cascadeOnDelete();
            $table->foreign('violation_id')
                  ->references('id')
                  ->on('violation')
                  ->cascadeOnDelete();
        });
        Schema::create('penalty', function (Blueprint $table) {
            $table->double('id')
                  ->primary();
            $table->text('description');
            $table->timestamp('created_at')
                  ->default(DB::raw("CURRENT_TIMESTAMP"));
        });
        Schema::create('violation_penalty', function (Blueprint $table) {
            $table->integer('violation_id');
            $table->integer('occurence');
            $table->double('penalty_id')
                  ->nullable();
            $table->string('other_penalty')
                  ->nullable();

            $table->foreign('violation_id')
                  ->references('id')
                  ->on('violation')
                  ->cascadeOnDelete();
            $table->foreign('penalty_id')
                  ->references('id')
                  ->on('penalty')
                  ->cascadeOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('violation');
        Schema::dropIfExists('complaint_violation');
        Schema::dropIfExists('penalty');
        Schema::dropIfExists('violation_penalty');
    }
};
