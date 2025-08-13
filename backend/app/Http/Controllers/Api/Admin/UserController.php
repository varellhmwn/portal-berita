<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;

class UserController extends Controller
{
    /**
     * Menampilkan semua user dengan pagination dan filter
     */
    public function index(Request $request)
    {
        try {
            $query = User::withCount(['articles', 'comments']);

            // Filter berdasarkan role
            if ($request->has('role')) {
                $query->where('role', $request->role);
            }

            // Search berdasarkan nama atau email
            if ($request->has('search')) {
                $query->where(function ($q) use ($request) {
                    $q->where('name', 'like', '%' . $request->search . '%')
                      ->orWhere('email', 'like', '%' . $request->search . '%');
                });
            }

            $users = $query->latest()->paginate(15);

            return response()->json($users);
        } catch (\Exception $e) {
            Log::error('Error in UserController@index: ' . $e->getMessage());
            return response()->json([
                'message' => 'Terjadi kesalahan saat mengambil data users',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Menampilkan detail user
     */
    public function show(User $user)
    {
        $user->load(['articles' => function ($query) {
            $query->latest()->take(5);
        }, 'comments' => function ($query) {
            $query->latest()->take(5);
        }]);

        return response()->json($user);
    }

    /**
     * Update user
     */
    public function update(Request $request, User $user)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,' . $user->id,
            'role' => 'required|in:user,admin',
        ]);

        $user->update([
            'name' => $request->name,
            'email' => $request->email,
            'role' => $request->role,
        ]);

        return response()->json([
            'message' => 'User berhasil diperbarui',
            'user' => $user
        ]);
    }

    /**
     * Update password user
     */
    public function updatePassword(Request $request, User $user)
    {
        $request->validate([
            'password' => 'required|string|min:8|confirmed',
        ]);

        $user->update([
            'password' => Hash::make($request->password),
        ]);

        return response()->json([
            'message' => 'Password berhasil diperbarui'
        ]);
    }

    /**
     * Menghapus user
     */
    public function destroy(User $user)
    {
        // Prevent admin from deleting themselves
        if ($user->id === Auth::id()) {
            return response()->json([
                'message' => 'Tidak dapat menghapus akun sendiri'
            ], 403);
        }

        $user->delete();

        return response()->json([
            'message' => 'User berhasil dihapus'
        ]);
    }

    /**
     * Bulk delete users
     */
    public function bulkDelete(Request $request)
    {
        $request->validate([
            'user_ids' => 'required|array',
            'user_ids.*' => 'exists:users,id'
        ]);

        // Prevent admin from deleting themselves
        $userIds = array_filter($request->user_ids, function ($id) {
            return $id !== Auth::id();
        });

        User::whereIn('id', $userIds)->delete();

        return response()->json([
            'message' => count($userIds) . ' user berhasil dihapus'
        ]);
    }

    /**
     * Bulk update user roles
     */
    public function bulkUpdateRoles(Request $request)
    {
        $request->validate([
            'user_ids' => 'required|array',
            'user_ids.*' => 'exists:users,id',
            'role' => 'required|in:user,admin'
        ]);

        // Prevent admin from changing their own role
        $userIds = array_filter($request->user_ids, function ($id) {
            return $id !== Auth::id();
        });

        User::whereIn('id', $userIds)->update(['role' => $request->role]);

        return response()->json([
            'message' => count($userIds) . ' user berhasil diperbarui'
        ]);
    }

    /**
     * Statistik user
     */
    public function stats()
    {
        try {
            $stats = [
                'total_users' => User::count(),
                'admin_users' => User::where('role', 'admin')->count(),
                'regular_users' => User::where('role', 'user')->count(),
                'users_today' => User::whereDate('created_at', today())->count(),
                'users_this_week' => User::whereBetween('created_at', [now()->startOfWeek(), now()->endOfWeek()])->count(),
                'users_this_month' => User::whereMonth('created_at', now()->month)->count(),
            ];

            // User registrations per month (6 months) - Simplified for SQLite compatibility
            $monthlyRegistrations = collect();
            for ($i = 5; $i >= 0; $i--) {
                $date = now()->subMonths($i);
                $count = User::whereYear('created_at', $date->year)
                            ->whereMonth('created_at', $date->month)
                            ->count();
                
                $monthlyRegistrations->push([
                    'month' => $date->month,
                    'year' => $date->year,
                    'total' => $count
                ]);
            }

            // Top users by article count
            $topWriters = User::withCount('articles')
                ->orderBy('articles_count', 'desc')
                ->take(5)
                ->get();

            // Top users by comment count
            $topCommenters = User::withCount('comments')
                ->orderBy('comments_count', 'desc')
                ->take(5)
                ->get();

            return response()->json([
                'stats' => $stats,
                'monthlyRegistrations' => $monthlyRegistrations,
                'topWriters' => $topWriters,
                'topCommenters' => $topCommenters,
            ]);
        } catch (\Exception $e) {
            Log::error('Error in UserController@stats: ' . $e->getMessage());
            return response()->json([
                'message' => 'Terjadi kesalahan saat mengambil statistik users',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Export users data
     */
    public function export(Request $request)
    {
        $query = User::withCount(['articles', 'comments']);

        if ($request->has('role')) {
            $query->where('role', $request->role);
        }

        $users = $query->get(['id', 'name', 'email', 'role', 'created_at']);

        return response()->json([
            'users' => $users,
            'exported_at' => now()->toISOString(),
        ]);
    }
}
