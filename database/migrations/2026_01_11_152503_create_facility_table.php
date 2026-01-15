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
        Schema::create('facility', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->boolean('is_department')
                  ->default(false);
            $table->foreignId('building_id')
                  ->constrained('building')
                  ->cascadeOnDelete()
                  ->cascadeOnUpdate();
            $table->foreignId('floor_id')
                  ->constrained('floor')
                  ->cascadeOnDelete()
                  ->cascadeOnUpdate();
            $table->text('picture');
            $table->text('org_chart_picture')
                  ->nullable();
            $table->text('description')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('facility');
    }
};
