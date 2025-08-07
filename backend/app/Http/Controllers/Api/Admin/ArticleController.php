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
    public function index()
    {
        $articles = Auth::user()->articles()->latest()->get();
        return response()->json($articles);
    }

    /**
     * Menyimpan artikel baru.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'category' => 'required|string|max:255',
            'image_url' => 'nullable|url',
            'is_published' => 'sometimes|boolean',
        ]);

        $article = Auth::user()->articles()->create([
            'title' => $validated['title'],
            'content' => $validated['content'],
            'category' => $validated['category'],
            'image_url' => $validated['image_url'] ?? null,
            'is_published' => $validated['is_published'] ?? false,
            'published_at' => ($validated['is_published'] ?? false) ? now() : null,
        ]);

        return response()->json($article, 201);
    }
    
    /**
     * BARU: Mengambil satu artikel spesifik untuk diedit.
     */
    public function show(Article $article)
    {
        // Pastikan admin hanya bisa melihat artikel miliknya sendiri
        if ($article->user_id !== Auth::id()) {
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
        if ($article->user_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'category' => 'required|string|max:255',
            'image_url' => 'nullable|url',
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
    }

    /**
     * BARU: Menghapus artikel.
     */
    public function destroy(Article $article)
    {
        // Pastikan admin hanya bisa menghapus artikel miliknya sendiri
        if ($article->user_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $article->delete();

        return response()->json(['message' => 'Artikel berhasil dihapus'], 200);
    }
}