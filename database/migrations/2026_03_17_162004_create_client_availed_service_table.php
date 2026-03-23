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
        Schema::create('client_availed_service', function (Blueprint $table) {
            $table->id();
            $table->foreignId('service_id')
                  ->references('id')
                  ->on('service')
                  ->cascadeOnDelete()
                  ->cascadeOnUpdate();
            $table->string('queueing_number')
                  ->unique();
            $table->string('name');
            $table->string('client_type');
            $table->json('selected_requirements');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('client_availed_service');
    }
};
