import React, { useState, useEffect } from 'react';
import { FaUsers, FaNewspaper, FaComments, FaChartLine, FaEye, FaEdit, FaTrash, FaCheck, FaTimes } from 'react-icons/fa';
import apiClient from '../api/axiosConfig';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [recentArticles, setRecentArticles] = useState([]);
    const [recentComments, setRecentComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            const [statsResponse, chartsResponse] = await Promise.all([
                apiClient.get('/admin/dashboard/stats'),
                apiClient.get('/admin/dashboard/charts')
            ]);

            setStats(statsResponse.data.stats);
            setRecentArticles(statsResponse.data.recentArticles);
            setRecentComments(statsResponse.data.recentComments);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            setError('Gagal memuat data dashboard');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Memuat dashboard...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                {error}
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="flex items-center">
                        <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                            <FaNewspaper className="h-6 w-6" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Artikel</p>
                            <p className="text-2xl font-semibold text-gray-900">{stats?.total_articles || 0}</p>
                        </div>
                    </div>
                    <div className="mt-4">
                        <span className="text-sm text-green-600">
                            {stats?.published_articles || 0} Published
                        </span>
                        <span className="text-sm text-yellow-600 ml-2">
                            {stats?.draft_articles || 0} Draft
                        </span>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="flex items-center">
                        <div className="p-3 rounded-full bg-green-100 text-green-600">
                            <FaComments className="h-6 w-6" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Komentar</p>
                            <p className="text-2xl font-semibold text-gray-900">{stats?.total_comments || 0}</p>
                        </div>
                    </div>
                    <div className="mt-4">
                        <span className="text-sm text-green-600">
                            {stats?.total_comments - (stats?.pending_comments || 0)} Approved
                        </span>
                        <span className="text-sm text-red-600 ml-2">
                            {stats?.pending_comments || 0} Pending
                        </span>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="flex items-center">
                        <div className="p-3 rounded-full bg-purple-100 text-purple-600">
                            <FaUsers className="h-6 w-6" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Users</p>
                            <p className="text-2xl font-semibold text-gray-900">{stats?.total_users || 0}</p>
                        </div>
                    </div>
                    <div className="mt-4">
                        <span className="text-sm text-purple-600">
                            {stats?.admin_users || 0} Admin
                        </span>
                        <span className="text-sm text-gray-600 ml-2">
                            {stats?.regular_users || 0} Regular
                        </span>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="flex items-center">
                        <div className="p-3 rounded-full bg-orange-100 text-orange-600">
                            <FaChartLine className="h-6 w-6" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Aktivitas</p>
                            <p className="text-2xl font-semibold text-gray-900">
                                {((stats?.published_articles || 0) + (stats?.total_comments || 0))}
                            </p>
                        </div>
                    </div>
                    <div className="mt-4">
                        <span className="text-sm text-orange-600">
                            Total Aktivitas
                        </span>
                    </div>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Articles */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Artikel Terbaru</h3>
                    <div className="space-y-4">
                        {recentArticles.map((article) => (
                            <div key={article.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div className="flex-1">
                                    <h4 className="font-medium text-gray-900 truncate">{article.title}</h4>
                                    <p className="text-sm text-gray-600">
                                        oleh {article.author?.name || 'Unknown'} • {article.category}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        {new Date(article.created_at).toLocaleDateString('id-ID')}
                                    </p>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <span className={`px-2 py-1 text-xs rounded-full ${
                                        article.is_published 
                                            ? 'bg-green-100 text-green-800' 
                                            : 'bg-yellow-100 text-yellow-800'
                                    }`}>
                                        {article.is_published ? 'Published' : 'Draft'}
                                    </span>
                                </div>
                            </div>
                        ))}
                        {recentArticles.length === 0 && (
                            <p className="text-gray-500 text-center py-4">Belum ada artikel</p>
                        )}
                    </div>
                </div>

                {/* Recent Comments */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Komentar Terbaru</h3>
                    <div className="space-y-4">
                        {recentComments.map((comment) => (
                            <div key={comment.id} className="flex items-start justify-between p-3 bg-gray-50 rounded-lg">
                                <div className="flex-1">
                                    <p className="text-sm text-gray-900 line-clamp-2">{comment.content}</p>
                                    <p className="text-sm text-gray-600">
                                        oleh {comment.user?.name || 'Anonymous'}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        pada artikel: {comment.article?.title || 'Unknown'}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        {new Date(comment.created_at).toLocaleDateString('id-ID')}
                                    </p>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <span className={`px-2 py-1 text-xs rounded-full ${
                                        comment.is_approved 
                                            ? 'bg-green-100 text-green-800' 
                                            : 'bg-red-100 text-red-800'
                                    }`}>
                                        {comment.is_approved ? 'Approved' : 'Pending'}
                                    </span>
                                </div>
                            </div>
                        ))}
                        {recentComments.length === 0 && (
                            <p className="text-gray-500 text-center py-4">Belum ada komentar</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button className="flex items-center justify-center p-4 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
                        <FaNewspaper className="h-5 w-5 mr-2" />
                        Buat Artikel Baru
                    </button>
                    <button className="flex items-center justify-center p-4 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors">
                        <FaComments className="h-5 w-5 mr-2" />
                        Moderasi Komentar
                    </button>
                    <button className="flex items-center justify-center p-4 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors">
                        <FaUsers className="h-5 w-5 mr-2" />
                        Kelola Users
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
