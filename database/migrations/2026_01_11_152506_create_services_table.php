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
        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            #$table->json('transaction_type');
            #$table->json('client_type');
            $table->foreignId('facility_id')
                  ->constrained('facility')
                  ->cascadeOnDelete()
                  ->cascadeOnUpdate();
            $table->text('description');
            $table->text('pdf_file');
            #$table->json('requirements');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('services');
    }
};
