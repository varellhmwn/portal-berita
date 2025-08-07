<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Article;
use Illuminate\Http\Request;

class ArticleController extends Controller
{
    /**
     * Menampilkan semua artikel, dengan filter kategori, pencarian, dan pagination.
     */
    public function index(Request $request)
    {
        // Mulai query builder untuk artikel yang sudah terbit
        $query = Article::query()->where('is_published', true);

        // Terapkan filter kategori jika ada
        $query->when($request->filled('category'), function ($q) use ($request) {
            $categoryName = $request->input('category');
            return $q->whereRaw('LOWER(category) = ?', [strtolower($categoryName)]);
        });

        // Terapkan filter pencarian jika ada
        $query->when($request->filled('search'), function ($q) use ($request) {
            $searchTerm = $request->input('search');
            // Cari di dalam judul ATAU konten
            return $q->where(function($subQuery) use ($searchTerm) {
                $subQuery->where('title', 'like', "%{$searchTerm}%")
                         ->orWhere('content', 'like', "%{$searchTerm}%");
            });
        });

        // Kembalikan hasil dengan pagination
        return $query->latest()->paginate(9);
    }

    /**
     * Menampilkan satu artikel spesifik.
     */
    public function show(Article $article)
    {
        // PERBAIKAN: Logika ini sekarang diisi dengan benar.
        
        // Pastikan artikel sudah dipublikasikan sebelum ditampilkan ke publik
        if (!$article->is_published) {
            return response()->json(['message' => 'Artikel tidak ditemukan atau masih dalam bentuk draf.'], 404);
        }

        // Jika artikel sudah dipublikasikan, kembalikan datanya
        return $article;
    }
}
