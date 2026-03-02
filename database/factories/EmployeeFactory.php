<?php

namespace Database\Factories;

use App\Http\Controllers\Auth\EmployeeController;
use App\Models\Facility;
use App\Models\Position;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Employee>
 */
class EmployeeFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $positions = Position::all(['id'])->toArray();
        $facilities = Facility::all(['id'])->toArray();
        $profile = new EmployeeController();
        $sex = fake()->randomElement(['male', 'female']);

        return [
            'id_number' => 'R-' . random_int(100, 999),
            'first_name' => fake()->firstName($sex),
            'middle_name' =>  fake()->lastName($sex),
            'last_name' => fake()->lastName($sex),
            'profile_picture' => $profile->generate_profile_picture($sex),
            'position_id' => $positions[random_int(0, sizeOf($positions) - 1)]['id'],
            'facility_id' => $facilities[random_int(0, sizeOf($facilities) - 1)]['id']
        ];
    }
}
