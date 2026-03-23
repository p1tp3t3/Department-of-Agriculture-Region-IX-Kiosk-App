<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Message>
 */
class MessageFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $sex = fake()->randomElement(['male', 'female']);
        $name = fake()->firstName($sex) . ' ' . fake()->lastName($sex) . ' ' . fake()->lastName($sex);
        return [
            'name' => $name,
            'email' => fake()->email(),
            'message' => fake()->paragraph()
        ];
    }
}
