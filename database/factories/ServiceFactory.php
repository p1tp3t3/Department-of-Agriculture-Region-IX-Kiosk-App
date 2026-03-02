<?php

namespace Database\Factories;

use App\Models\Facility;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\File;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Service>
 */
class ServiceFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $fileName = 'service_' . uniqid() . '.pdf';
        $facilities = Facility::all(['id'])->toArray();
        $facilityId = $facilities[random_int(0, sizeof($facilities) - 1)]['id'];

        File::put(public_path('services/' . $fileName), fake()->text(1000));
        return [
            'name' => fake()->sentence(5),
            'facility_id' => $facilityId,
            'description' => fake()->paragraph(2),
            'pdf_file' => $fileName
        ];
    }
}
