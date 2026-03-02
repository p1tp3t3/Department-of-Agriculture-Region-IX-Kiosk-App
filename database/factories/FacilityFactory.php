<?php

namespace Database\Factories;

use App\Http\Controllers\Auth\FloorDirectoryController;
use App\Models\Building;
use App\Models\Floor;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Facility>
 */
class FacilityFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $buildings = Building::all(['id'])->toArray();
        $buildingId = $buildings[random_int(0, sizeof($buildings) - 1)]['id'];
        $floors = Floor::where('building_id', $buildingId)->get(['id'])->toArray();
        $floorId = $floors[random_int(0, sizeof($floors) - 1)]['id'];
        $profile = new FloorDirectoryController();

        return [
            'name' => fake()->company(),
            'building_id' => $buildingId,
            'floor_id' => $floorId,
            'picture' => $profile->generate_facility_picture(),
            'description' => fake()->paragraph(5)
        ];
    }
}
