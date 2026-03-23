<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Feedback>
 */
class FeedbackFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $rate = random_int(0, 5);
        return [
            'email' => fake()->email(),
            'ratings' => $rate != 0 ? $rate : NULL,
            'comment' => fake()->sentence(10)
        ];
    }
}
