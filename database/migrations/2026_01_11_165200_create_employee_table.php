<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('employee', function (Blueprint $table) {
            $table->string('id_number')->primary();
            $table->string('first_name', 21);
            $table->string('middle_name', 21);
            $table->string('last_name', 21);
            $table->text('profile_picture');
            $table->foreignId('position_id')
                  ->constrained('position')
                  ->cascadeOnDelete()
                  ->cascadeOnUpdate();
            $table->foreignId('facility_id')
                  ->constrained('facility')
                  ->cascadeOnDelete()
                  ->cascadeOnUpdate();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('employee');
    }
};
