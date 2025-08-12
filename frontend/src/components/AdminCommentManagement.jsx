import React, { useState, useEffect } from 'react';
import apiClient from '../api/axiosConfig';
import { FaCheck, FaTimes, FaTrash, FaEye, FaFilter, FaDownload, FaComments } from 'react-icons/fa';

function AdminCommentManagement() {
    const [comments, setComments] = useState([]);
    const [stats, setStats] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedComments, setSelectedComments] = useState([]);
    const [filters, setFilters] = useState({
        status: 'all',
        article: '',
        user: '',
        date_from: '',
        date_to: ''
    });
    const [showFilters, setShowFilters] = useState(false);

    // Fetch comments and stats
    useEffect(() => {
        fetchComments();
        fetchStats();
    }, [filters]);

    const fetchComments = async () => {
        try {
            setLoading(true);
            const params = new URLSearchParams();
            if (filters.status !== 'all') params.append('status', filters.status);
            if (filters.article) params.append('article', filters.article);
            if (filters.user) params.append('user', filters.user);
            if (filters.date_from) params.append('date_from', filters.date_from);
            if (filters.date_to) params.append('date_to', filters.date_to);

            const response = await apiClient.get(`/admin/comments?${params}`);
            setComments(response.data.data || response.data);
        } catch (err) {
            setError('Gagal memuat komentar');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const fetchStats = async () => {
        try {
            const response = await apiClient.get('/admin/comments/stats');
            setStats(response.data);
        } catch (err) {
            console.error('Gagal memuat statistik komentar:', err);
        }
    };

    const handleApprove = async (commentId) => {
        try {
            await apiClient.post(`/admin/comments/${commentId}/approve`);
            setComments(comments.map(comment => 
                comment.id === commentId 
                    ? { ...comment, is_approved: true }
                    : comment
            ));
            fetchStats();
        } catch (err) {
            setError('Gagal menyetujui komentar');
            console.error(err);
        }
    };

    const handleReject = async (commentId) => {
        try {
            await apiClient.post(`/admin/comments/${commentId}/reject`);
            setComments(comments.map(comment => 
                comment.id === commentId 
                    ? { ...comment, is_approved: false }
                    : comment
            ));
            fetchStats();
        } catch (err) {
            setError('Gagal menolak komentar');
            console.error(err);
        }
    };

    const handleDelete = async (commentId) => {
        if (!window.confirm('Apakah Anda yakin ingin menghapus komentar ini?')) return;
        
        try {
            await apiClient.delete(`/admin/comments/${commentId}`);
            setComments(comments.filter(comment => comment.id !== commentId));
            setSelectedComments(selectedComments.filter(id => id !== commentId));
            fetchStats();
        } catch (err) {
            setError('Gagal menghapus komentar');
            console.error(err);
        }
    };

    const handleBulkApprove = async () => {
        if (selectedComments.length === 0) return;
        
        try {
            await apiClient.post('/admin/comments/bulk-approve', {
                comment_ids: selectedComments
            });
            setComments(comments.map(comment => 
                selectedComments.includes(comment.id)
                    ? { ...comment, is_approved: true }
                    : comment
            ));
            setSelectedComments([]);
            fetchStats();
        } catch (err) {
            setError('Gagal menyetujui komentar secara massal');
            console.error(err);
        }
    };

    const handleBulkReject = async () => {
        if (selectedComments.length === 0) return;
        
        try {
            await apiClient.post('/admin/comments/bulk-reject', {
                comment_ids: selectedComments
            });
            setComments(comments.map(comment => 
                selectedComments.includes(comment.id)
                    ? { ...comment, is_approved: false }
                    : comment
            ));
            setSelectedComments([]);
            fetchStats();
        } catch (err) {
            setError('Gagal menolak komentar secara massal');
            console.error(err);
        }
    };

    const handleBulkDelete = async () => {
        if (selectedComments.length === 0) return;
        
        if (!window.confirm(`Apakah Anda yakin ingin menghapus ${selectedComments.length} komentar?`)) return;
        
        try {
            await apiClient.post('/admin/comments/bulk-delete', {
                comment_ids: selectedComments
            });
            setComments(comments.filter(comment => !selectedComments.includes(comment.id)));
            setSelectedComments([]);
            fetchStats();
        } catch (err) {
            setError('Gagal menghapus komentar secara massal');
            console.error(err);
        }
    };

    const handleSelectAll = (checked) => {
        if (checked) {
            setSelectedComments(comments.map(comment => comment.id));
        } else {
            setSelectedComments([]);
        }
    };

    const handleSelectComment = (commentId, checked) => {
        if (checked) {
            setSelectedComments([...selectedComments, commentId]);
        } else {
            setSelectedComments(selectedComments.filter(id => id !== commentId));
        }
    };

    const clearFilters = () => {
        setFilters({
            status: 'all',
            article: '',
            user: '',
            date_from: '',
            date_to: ''
        });
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-lg shadow">
                    <div className="flex items-center">
                        <div className="p-2 bg-blue-100 rounded-lg">
                            <FaComments className="text-blue-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm text-gray-600">Total Komentar</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.total || 0}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow">
                    <div className="flex items-center">
                        <div className="p-2 bg-green-100 rounded-lg">
                            <FaCheck className="text-green-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm text-gray-600">Disetujui</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.approved || 0}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow">
                    <div className="flex items-center">
                        <div className="p-2 bg-yellow-100 rounded-lg">
                            <FaTimes className="text-yellow-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm text-gray-600">Menunggu</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.pending || 0}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow">
                    <div className="flex items-center">
                        <div className="p-2 bg-red-100 rounded-lg">
                            <FaTrash className="text-red-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm text-gray-600">Ditolak</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.rejected || 0}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters and Actions */}
            <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
                        >
                            <FaFilter />
                            Filter
                        </button>
                        {selectedComments.length > 0 && (
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-600">
                                    {selectedComments.length} komentar dipilih
                                </span>
                                <button
                                    onClick={handleBulkApprove}
                                    className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded text-sm"
                                >
                                    Setujui
                                </button>
                                <button
                                    onClick={handleBulkReject}
                                    className="px-3 py-1 bg-yellow-600 hover:bg-yellow-700 text-white rounded text-sm"
                                >
                                    Tolak
                                </button>
                                <button
                                    onClick={handleBulkDelete}
                                    className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-sm"
                                >
                                    Hapus
                                </button>
                            </div>
                        )}
                    </div>
                    <button
                        onClick={fetchComments}
                        className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg"
                    >
                        Refresh
                    </button>
                </div>

                {/* Filter Form */}
                {showFilters && (
                    <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                <select
                                    value={filters.status}
                                    onChange={(e) => setFilters({...filters, status: e.target.value})}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                >
                                    <option value="all">Semua</option>
                                    <option value="approved">Disetujui</option>
                                    <option value="pending">Menunggu</option>
                                    <option value="rejected">Ditolak</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Artikel</label>
                                <input
                                    type="text"
                                    value={filters.article}
                                    onChange={(e) => setFilters({...filters, article: e.target.value})}
                                    placeholder="Cari artikel..."
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">User</label>
                                <input
                                    type="text"
                                    value={filters.user}
                                    onChange={(e) => setFilters({...filters, user: e.target.value})}
                                    placeholder="Cari user..."
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Dari Tanggal</label>
                                <input
                                    type="date"
                                    value={filters.date_from}
                                    onChange={(e) => setFilters({...filters, date_from: e.target.value})}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Sampai Tanggal</label>
                                <input
                                    type="date"
                                    value={filters.date_to}
                                    onChange={(e) => setFilters({...filters, date_to: e.target.value})}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                />
                            </div>
                        </div>
                        <div className="mt-4 flex gap-2">
                            <button
                                onClick={clearFilters}
                                className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded"
                            >
                                Clear
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Comments Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left">
                                    <input
                                        type="checkbox"
                                        checked={selectedComments.length === comments.length && comments.length > 0}
                                        onChange={(e) => handleSelectAll(e.target.checked)}
                                        className="rounded border-gray-300"
                                    />
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Komentar
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    User
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Artikel
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Tanggal
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Aksi
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {comments.map((comment) => (
                                <tr key={comment.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <input
                                            type="checkbox"
                                            checked={selectedComments.includes(comment.id)}
                                            onChange={(e) => handleSelectComment(comment.id, e.target.checked)}
                                            className="rounded border-gray-300"
                                        />
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="max-w-xs">
                                            <p className="text-sm text-gray-900 truncate">
                                                {comment.content}
                                            </p>
                                            {comment.parent_id && (
                                                <p className="text-xs text-gray-500 mt-1">
                                                    Balasan untuk komentar #{comment.parent_id}
                                                </p>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm text-gray-900">
                                            {comment.user?.name || 'Unknown'}
                                        </div>
                                        <div className="text-sm text-gray-500">
                                            {comment.user?.email}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm text-gray-900">
                                            {comment.article?.title || 'Unknown Article'}
                                        </div>
                                        <div className="text-sm text-gray-500">
                                            ID: {comment.article_id}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                            comment.is_approved === true
                                                ? 'bg-green-100 text-green-800'
                                                : comment.is_approved === false
                                                ? 'bg-red-100 text-red-800'
                                                : 'bg-yellow-100 text-yellow-800'
                                        }`}>
                                            {comment.is_approved === true ? 'Disetujui' : 
                                             comment.is_approved === false ? 'Ditolak' : 'Menunggu'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {formatDate(comment.created_at)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <div className="flex space-x-2">
                                            {comment.is_approved !== true && (
                                                <button
                                                    onClick={() => handleApprove(comment.id)}
                                                    className="text-green-600 hover:text-green-900"
                                                    title="Setujui"
                                                >
                                                    <FaCheck />
                                                </button>
                                            )}
                                            {comment.is_approved !== false && (
                                                <button
                                                    onClick={() => handleReject(comment.id)}
                                                    className="text-yellow-600 hover:text-yellow-900"
                                                    title="Tolak"
                                                >
                                                    <FaTimes />
                                                </button>
                                            )}
                                            <button
                                                onClick={() => handleDelete(comment.id)}
                                                className="text-red-600 hover:text-red-900"
                                                title="Hapus"
                                            >
                                                <FaTrash />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                
                {comments.length === 0 && (
                    <div className="text-center py-12">
                        <FaComments className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-sm font-medium text-gray-900">Tidak ada komentar</h3>
                        <p className="mt-1 text-sm text-gray-500">
                            {filters.status !== 'all' ? 'Coba ubah filter Anda.' : 'Belum ada komentar yang dibuat.'}
                        </p>
                    </div>
                )}
            </div>

            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    {error}
                </div>
            )}
        </div>
    );
}

export default AdminCommentManagement;
