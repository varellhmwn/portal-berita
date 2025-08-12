<?php
namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;

class ArticleController extends Controller
{
    /**
     * Menampilkan daftar artikel milik admin.
     */
    public function index(Request $request)
    {
        $query = Article::where('author_id', Auth::id())->with('author:id,name');

        // Filter by category
        if ($request->has('category') && $request->category !== 'all') {
            $query->where('category', $request->category);
        }

        // Filter by status
        if ($request->has('status') && $request->status !== 'all') {
            if ($request->status === 'published') {
                $query->where('is_published', true);
            } elseif ($request->status === 'draft') {
                $query->where('is_published', false);
            }
        }

        // Search by title
        if ($request->has('search') && !empty($request->search)) {
            $query->where('title', 'like', '%' . $request->search . '%');
        }

        $articles = $query->latest()->get();
        return response()->json([
            'data' => $articles
        ]);
    }

    /**
     * Menyimpan artikel baru.
     */
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'category' => 'required|string|max:100',
            'image_url' => 'nullable|string',
            'is_published' => 'boolean',
            'view_count' => 'integer|min:0',
        ]);

        try {
            $article = Article::create([
                'title' => $request->title,
                'content' => $request->content,
                'category' => $request->category,
                'image_url' => $request->image_url,
                'is_published' => $request->is_published ?? false,
                'view_count' => $request->view_count ?? 0,
                'author_id' => Auth::id(),
                'published_at' => $request->is_published ? now() : null,
            ]);

            return response()->json([
                'message' => 'Article created successfully',
                'data' => $article->load('author')
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to create article',
                'error' => $e->getMessage()
            ], 500);
        }
    }
    
    /**
     * BARU: Mengambil satu artikel spesifik untuk diedit.
     */
    public function show(Article $article)
    {
        // Pastikan admin hanya bisa melihat artikel miliknya sendiri
        if ($article->author_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        return response()->json($article);
    }

    /**
     * BARU: Memperbarui artikel yang sudah ada.
     */
    public function update(Request $request, Article $article)
    {
        // Pastikan admin hanya bisa mengedit artikel miliknya sendiri
        if ($article->author_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        try {
            $validated = $request->validate([
                'title' => 'required|string|max:255',
                'content' => 'required|string',
                'category' => 'required|string|max:255',
                'image_url' => 'nullable|string',
                'is_published' => 'sometimes|boolean',
            ]);

            $article->update([
                'title' => $validated['title'],
                'content' => $validated['content'],
                'category' => $validated['category'],
                'image_url' => $validated['image_url'] ?? null,
                'is_published' => $validated['is_published'] ?? false,
                'published_at' => ($validated['is_published'] ?? false) ? now() : $article->published_at,
            ]);

            return response()->json($article);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'message' => 'Validasi gagal',
                'errors' => $e->errors()
            ], 422);
        }
    }

    /**
     * BARU: Menghapus artikel.
     */
    public function destroy(Article $article)
    {
        // Pastikan admin hanya bisa menghapus artikel miliknya sendiri
        if ($article->author_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $article->delete();

        return response()->json(['message' => 'Artikel berhasil dihapus'], 200);
    }

    /**
     * Bulk delete articles
     */
    public function bulkDelete(Request $request)
    {
        $request->validate([
            'article_ids' => 'required|array',
            'article_ids.*' => 'integer|exists:articles,id'
        ]);

        $articles = Article::whereIn('id', $request->article_ids)
            ->where('author_id', Auth::id())
            ->get();

        $articles->each(function ($article) {
            $article->delete();
        });

        return response()->json([
            'message' => count($articles) . ' artikel berhasil dihapus'
        ]);
    }

    /**
     * Bulk publish articles
     */
    public function bulkPublish(Request $request)
    {
        $request->validate([
            'article_ids' => 'required|array',
            'article_ids.*' => 'integer|exists:articles,id'
        ]);

        $articles = Article::whereIn('id', $request->article_ids)
            ->where('author_id', Auth::id())
            ->get();

        $articles->each(function ($article) {
            $article->update([
                'is_published' => true,
                'published_at' => now()
            ]);
        });

        return response()->json([
            'message' => count($articles) . ' artikel berhasil dipublish'
        ]);
    }

    /**
     * Bulk unpublish articles
     */
    public function bulkUnpublish(Request $request)
    {
        $request->validate([
            'article_ids' => 'required|array',
            'article_ids.*' => 'integer|exists:articles,id'
        ]);

        $articles = Article::whereIn('id', $request->article_ids)
            ->where('author_id', Auth::id())
            ->get();

        $articles->each(function ($article) {
            $article->update([
                'is_published' => false,
                'published_at' => null
            ]);
        });

        return response()->json([
            'message' => count($articles) . ' artikel berhasil diunpublish'
        ]);
    }
}