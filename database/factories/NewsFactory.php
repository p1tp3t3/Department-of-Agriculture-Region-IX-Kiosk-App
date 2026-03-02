<?php

namespace Database\Factories;

use App\Http\Controllers\Auth\NewsAnnouncementsController;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\News>
 */
class NewsFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $profile = new NewsAnnouncementsController();

        return [
            'title' => fake()->sentence(5),
            'picture' => $profile->generate_news_picture(),
            'short_description' => fake()->paragraph(5),
            'url' => fake()->url()
        ];
    }
}
