<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Article>
 */
class ArticleFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $categories = ['Politik', 'Edukasi', 'Olahraga', 'Lifestyle', 'Properti', 'Travel'];

        return [
            'user_id' => 1,
            'title' => fake()->sentence(7),
            'category' => fake()->randomElement($categories),
            'content' => fake()->paragraphs(10, true),
            
            // PERUBAHAN: Ganti placeholder statis dengan URL gambar acak dari Picsum Photos.
            // Menambahkan angka acak di akhir URL memastikan setiap artikel mendapat gambar yang berbeda.
            'image_url' => 'https://picsum.photos/600/400?random=' . fake()->randomNumber(5),
            
            'is_published' => true,
            'published_at' => now(),
        ];
    }
}
