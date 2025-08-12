import React, { useState, useEffect } from 'react';
import apiClient from '../api/axiosConfig';
import { FaEdit, FaTrash, FaEye, FaFilter, FaPlus, FaCheck, FaTimes } from 'react-icons/fa';

function AdminArticleManagement() {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedArticles, setSelectedArticles] = useState([]);
    const [filters, setFilters] = useState({
        category: 'all',
        status: 'all',
        search: ''
    });
    const [showFilters, setShowFilters] = useState(false);
    const [editModal, setEditModal] = useState({ show: false, article: null });
    const [editForm, setEditForm] = useState({
        title: '',
        content: '',
        category: 'Politik',
        image_url: '',
        is_published: false
    });

    const categories = ['Politik', 'Edukasi', 'Olahraga', 'Lifestyle', 'Properti', 'Travel'];

    // Fetch articles
    useEffect(() => {
        fetchArticles();
    }, [filters]);

    const fetchArticles = async () => {
        try {
            setLoading(true);
            const params = new URLSearchParams();
            if (filters.category !== 'all') params.append('category', filters.category);
            if (filters.status !== 'all') params.append('status', filters.status);
            if (filters.search) params.append('search', filters.search);

            const response = await apiClient.get(`/admin/articles?${params}`);
            setArticles(response.data.data || response.data);
        } catch (err) {
            setError('Gagal memuat artikel');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (articleId) => {
        if (!window.confirm('Apakah Anda yakin ingin menghapus artikel ini?')) return;
        
        try {
            await apiClient.delete(`/admin/articles/${articleId}`);
            setArticles(articles.filter(article => article.id !== articleId));
            setSelectedArticles(selectedArticles.filter(id => id !== articleId));
        } catch (err) {
            setError('Gagal menghapus artikel');
            console.error(err);
        }
    };

    const handleBulkDelete = async () => {
        if (selectedArticles.length === 0) return;
        
        if (!window.confirm(`Apakah Anda yakin ingin menghapus ${selectedArticles.length} artikel?`)) return;
        
        try {
            await apiClient.post('/admin/articles/bulk-delete', {
                article_ids: selectedArticles
            });
            setArticles(articles.filter(article => !selectedArticles.includes(article.id)));
            setSelectedArticles([]);
        } catch (err) {
            setError('Gagal menghapus artikel secara massal');
            console.error(err);
        }
    };

    const handleBulkPublish = async () => {
        if (selectedArticles.length === 0) return;
        
        try {
            await apiClient.post('/admin/articles/bulk-publish', {
                article_ids: selectedArticles
            });
            setArticles(articles.map(article => 
                selectedArticles.includes(article.id)
                    ? { ...article, is_published: true }
                    : article
            ));
            setSelectedArticles([]);
        } catch (err) {
            setError('Gagal mempublikasikan artikel secara massal');
            console.error(err);
        }
    };

    const handleBulkUnpublish = async () => {
        if (selectedArticles.length === 0) return;
        
        try {
            await apiClient.post('/admin/articles/bulk-unpublish', {
                article_ids: selectedArticles
            });
            setArticles(articles.map(article => 
                selectedArticles.includes(article.id)
                    ? { ...article, is_published: false }
                    : article
            ));
            setSelectedArticles([]);
        } catch (err) {
            setError('Gagal unpublish artikel secara massal');
            console.error(err);
        }
    };

    const openEditModal = (article) => {
        setEditForm({
            title: article.title,
            content: article.content,
            category: article.category,
            image_url: article.image_url || '',
            is_published: article.is_published
        });
        setEditModal({ show: true, article });
    };

    const closeEditModal = () => {
        setEditModal({ show: false, article: null });
        setEditForm({
            title: '',
            content: '',
            category: 'Politik',
            image_url: '',
            is_published: false
        });
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        try {
            // Ensure boolean values are properly formatted
            const dataToSend = {
                ...editForm,
                is_published: Boolean(editForm.is_published)
            };
            console.log('Sending data:', dataToSend); // Debug log
            const response = await apiClient.put(`/admin/articles/${editModal.article.id}`, dataToSend);
            setArticles(articles.map(article => 
                article.id === editModal.article.id
                    ? response.data
                    : article
            ));
            closeEditModal();
        } catch (err) {
            console.log('Error response:', err.response?.data); // Debug log
            if (err.response && err.response.data && err.response.data.errors) {
                // Show specific validation errors
                const errorMessages = Object.values(err.response.data.errors).flat();
                setError('Validasi gagal: ' + errorMessages.join(', '));
            } else {
                setError('Gagal memperbarui artikel');
            }
            console.error(err);
        }
    };

    const handleSelectAll = (checked) => {
        if (checked) {
            setSelectedArticles(articles.map(article => article.id));
        } else {
            setSelectedArticles([]);
        }
    };

    const handleSelectArticle = (articleId, checked) => {
        if (checked) {
            setSelectedArticles([...selectedArticles, articleId]);
        } else {
            setSelectedArticles(selectedArticles.filter(id => id !== articleId));
        }
    };

    const clearFilters = () => {
        setFilters({
            category: 'all',
            status: 'all',
            search: ''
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

    const truncateText = (text, maxLength = 100) => {
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength) + '...';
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
                        {selectedArticles.length > 0 && (
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-600">
                                    {selectedArticles.length} artikel dipilih
                                </span>
                                <button
                                    onClick={handleBulkPublish}
                                    className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded text-sm"
                                >
                                    Publish
                                </button>
                                <button
                                    onClick={handleBulkUnpublish}
                                    className="px-3 py-1 bg-yellow-600 hover:bg-yellow-700 text-white rounded text-sm"
                                >
                                    Unpublish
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
                    <div className="flex gap-2">
                        <button
                            onClick={fetchArticles}
                            className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg"
                        >
                            Refresh
                        </button>
                    </div>
                </div>

                {/* Filter Form */}
                {showFilters && (
                    <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
                                <select
                                    value={filters.category}
                                    onChange={(e) => setFilters({...filters, category: e.target.value})}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                >
                                    <option value="all">Semua Kategori</option>
                                    {categories.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                <select
                                    value={filters.status}
                                    onChange={(e) => setFilters({...filters, status: e.target.value})}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                >
                                    <option value="all">Semua Status</option>
                                    <option value="published">Published</option>
                                    <option value="draft">Draft</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Cari</label>
                                <input
                                    type="text"
                                    value={filters.search}
                                    onChange={(e) => setFilters({...filters, search: e.target.value})}
                                    placeholder="Cari judul artikel..."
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

            {/* Articles Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left">
                                    <input
                                        type="checkbox"
                                        checked={selectedArticles.length === articles.length && articles.length > 0}
                                        onChange={(e) => handleSelectAll(e.target.checked)}
                                        className="rounded border-gray-300"
                                    />
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Artikel
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Kategori
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Views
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
                            {articles.map((article) => (
                                <tr key={article.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <input
                                            type="checkbox"
                                            checked={selectedArticles.includes(article.id)}
                                            onChange={(e) => handleSelectArticle(article.id, e.target.checked)}
                                            className="rounded border-gray-300"
                                        />
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            {article.image_url && (
                                                <img
                                                    src={article.image_url}
                                                    alt={article.title}
                                                    className="h-12 w-12 rounded-lg object-cover mr-4"
                                                />
                                            )}
                                            <div>
                                                <div className="text-sm font-medium text-gray-900">
                                                    {article.title}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {truncateText(article.content, 80)}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                                            {article.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                            article.is_published
                                                ? 'bg-green-100 text-green-800'
                                                : 'bg-yellow-100 text-yellow-800'
                                        }`}>
                                            {article.is_published ? 'Published' : 'Draft'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        <div className="flex items-center gap-1">
                                            <span className="text-gray-400">👁️</span>
                                            {article.view_count ? (article.view_count >= 1000 ? (article.view_count / 1000).toFixed(1) + 'k' : article.view_count) : '0'}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {formatDate(article.created_at)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <div className="flex space-x-2">
                                            <button
                                                onClick={() => openEditModal(article)}
                                                className="text-blue-600 hover:text-blue-900"
                                                title="Edit"
                                            >
                                                <FaEdit />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(article.id)}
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
                
                {articles.length === 0 && (
                    <div className="text-center py-12">
                        <FaEye className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-sm font-medium text-gray-900">Tidak ada artikel</h3>
                        <p className="mt-1 text-sm text-gray-500">
                            {filters.category !== 'all' || filters.status !== 'all' || filters.search ? 'Coba ubah filter Anda.' : 'Belum ada artikel yang dibuat.'}
                        </p>
                    </div>
                )}
            </div>

            {/* Edit Modal */}
            {editModal.show && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
                    <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
                        <div className="mt-3">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Edit Artikel</h3>
                            <form onSubmit={handleEditSubmit}>
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Judul</label>
                                    <input
                                        type="text"
                                        value={editForm.title}
                                        onChange={(e) => setEditForm({...editForm, title: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                        required
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">URL Gambar</label>
                                    <input
                                        type="url"
                                        value={editForm.image_url}
                                        onChange={(e) => setEditForm({...editForm, image_url: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                        placeholder="https://..."
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
                                    <select
                                        value={editForm.category}
                                        onChange={(e) => setEditForm({...editForm, category: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                    >
                                        {categories.map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Konten</label>
                                    <textarea
                                        value={editForm.content}
                                        onChange={(e) => setEditForm({...editForm, content: e.target.value})}
                                        rows="8"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                        required
                                    />
                                </div>
                                <div className="mb-6">
                                    <label className="inline-flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={editForm.is_published}
                                            onChange={(e) => setEditForm({...editForm, is_published: e.target.checked})}
                                            className="rounded border-gray-300"
                                        />
                                        <span className="ml-2 text-sm text-gray-700">Publish artikel</span>
                                    </label>
                                </div>
                                <div className="flex justify-end gap-3">
                                    <button
                                        type="button"
                                        onClick={closeEditModal}
                                        className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded-md"
                                    >
                                        Batal
                                    </button>
                                    <button
                                        type="submit"
                                        className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-md"
                                    >
                                        Simpan
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    {error}
                </div>
            )}
        </div>
    );
}

export default AdminArticleManagement;
