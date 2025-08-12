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
        $query = Article::query()->where('is_published', true);


        $query->when($request->filled('category'), function ($q) use ($request) {
            $categoryName = $request->input('category');
            return $q->whereRaw('LOWER(category) = ?', [strtolower($categoryName)]);
        });

        $query->when($request->filled('search'), function ($q) use ($request) {
            $searchTerm = $request->input('search');

            return $q->where(function ($subQuery) use ($searchTerm) {
                $subQuery->where('title', 'like', "%{$searchTerm}%")
                    ->orWhere('content', 'like', "%{$searchTerm}%");
            });
        });

        return $query->latest()->paginate(9);
    }

    /**
     * Display the specified article and increment view count
     */
    public function show($id)
    {
        try {
            $article = Article::with(['author', 'comments.user'])
                ->where('id', $id)
                ->where('is_published', true)
                ->first();

            if (!$article) {
                return response()->json([
                    'message' => 'Article not found'
                ], 404);
            }

            // Increment view count
            $article->incrementViewCount();

            // Return article directly without data wrapper
            return response()->json($article->fresh(['author', 'comments.user']));

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to fetch article',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function trending()
    {
        $trendingArticles = Article::where('is_published', true)
            ->latest() 
            ->take(5)   
            ->get();

        return response()->json($trendingArticles);
    }
}
