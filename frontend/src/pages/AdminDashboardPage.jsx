import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import apiClient from '../api/axiosConfig';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AdminDashboard from '../components/AdminDashboard';
import AdminUserManagement from '../components/AdminUserManagement';
import AdminArticleManagement from '../components/AdminArticleManagement';
import AdminCommentManagement from '../components/AdminCommentManagement';
import { FaTachometerAlt, FaUsers, FaNewspaper, FaComments, FaCog } from 'react-icons/fa';

function AdminDashboardPage() {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('dashboard');
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [category, setCategory] = useState('Politik');
    const [imageUrl, setImageUrl] = useState('');
    const [isPublished, setIsPublished] = useState(false);
    const [message, setMessage] = useState('');

    const categories = ['Politik', 'Edukasi', 'Olahraga', 'Lifestyle', 'Properti', 'Travel'];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        try {
            await apiClient.post('/admin/articles', {
                title,
                content,
                category,
                image_url: imageUrl,
                is_published: isPublished,
            });
            setMessage('Artikel berhasil dibuat!');
            // Kosongkan form
            setTitle('');
            setContent('');
            setCategory('Politik');
            setImageUrl('');
            setIsPublished(false);
        } catch (error) {
            setMessage('Gagal membuat artikel. Pastikan semua field terisi.');
            console.error(error);
        }
    };

    const renderTabContent = () => {
        switch (activeTab) {
            case 'dashboard':
                return <AdminDashboard />;
            case 'users':
                return <AdminUserManagement />;
            case 'articles':
                return (
                    <div className="space-y-6">
                        {/* Form untuk Membuat Artikel Baru */}
                        <div className="bg-white p-8 rounded-lg shadow-md">
                            <h2 className="text-2xl font-bold mb-4">Buat Artikel Baru</h2>
                            <form onSubmit={handleSubmit}>
                                <div className="mb-4">
                                    <label htmlFor="title" className="block text-slate-700 font-bold mb-2">Judul</label>
                                    <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="shadow border rounded w-full py-2 px-3" required />
                                </div>
                                <div className="mb-4">
                                    <label htmlFor="image_url" className="block text-slate-700 font-bold mb-2">URL Gambar</label>
                                    <input type="url" id="image_url" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="shadow border rounded w-full py-2 px-3" placeholder="https://..." />
                                </div>
                                <div className="mb-4">
                                    <label htmlFor="category" className="block text-slate-700 font-bold mb-2">Kategori</label>
                                    <select id="category" value={category} onChange={(e) => setCategory(e.target.value)} className="shadow border rounded w-full py-2 px-3">
                                        {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                    </select>
                                </div>
                                <div className="mb-6">
                                    <label htmlFor="content" className="block text-slate-700 font-bold mb-2">Konten</label>
                                    <textarea id="content" rows="10" value={content} onChange={(e) => setContent(e.target.value)} className="shadow border rounded w-full py-2 px-3" required></textarea>
                                </div>
                                <div className="mb-6">
                                    <label className="inline-flex items-center">
                                        <input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} className="form-checkbox h-5 w-5 text-teal-600" />
                                        <span className="ml-2 text-slate-700">Langsung Publikasikan?</span>
                                    </label>
                                </div>
                                <button type="submit" className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded">
                                    Simpan Artikel
                                </button>
                                {message && <p className="mt-4 text-green-600">{message}</p>}
                            </form>
                        </div>
                        
                        {/* Article Management */}
                        <AdminArticleManagement />
                    </div>
                );
            case 'comments':
                return <AdminCommentManagement />;
            case 'settings':
                return (
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h2 className="text-2xl font-bold mb-4">Pengaturan Admin</h2>
                        <p className="text-gray-600">Pengaturan admin akan segera hadir...</p>
                    </div>
                );
            default:
                return <AdminDashboard />;
        }
    };

    return (
        <div className="bg-slate-100 min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow container mx-auto px-6 py-8">
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-3xl font-bold text-slate-800">Admin Panel</h1>
                    <div className="text-sm text-gray-600">
                        Welcome, {user?.name}!
                    </div>
                </div>

                {/* Navigation Tabs */}
                <div className="bg-white rounded-lg shadow-md mb-6">
                    <div className="border-b border-gray-200">
                        <nav className="flex space-x-8 px-6">
                            <button
                                onClick={() => setActiveTab('dashboard')}
                                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${
                                    activeTab === 'dashboard'
                                        ? 'border-blue-500 text-blue-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                            >
                                <FaTachometerAlt className="mr-2" />
                                Dashboard
                            </button>
                            <button
                                onClick={() => setActiveTab('users')}
                                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${
                                    activeTab === 'users'
                                        ? 'border-blue-500 text-blue-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                            >
                                <FaUsers className="mr-2" />
                                Users
                            </button>
                            <button
                                onClick={() => setActiveTab('articles')}
                                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${
                                    activeTab === 'articles'
                                        ? 'border-blue-500 text-blue-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                            >
                                <FaNewspaper className="mr-2" />
                                Articles
                            </button>
                            <button
                                onClick={() => setActiveTab('comments')}
                                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${
                                    activeTab === 'comments'
                                        ? 'border-blue-500 text-blue-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                            >
                                <FaComments className="mr-2" />
                                Comments
                            </button>
                            <button
                                onClick={() => setActiveTab('settings')}
                                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${
                                    activeTab === 'settings'
                                        ? 'border-blue-500 text-blue-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                            >
                                <FaCog className="mr-2" />
                                Settings
                            </button>
                        </nav>
                    </div>
                </div>

                {/* Tab Content */}
                <div className="mb-8">
                    {renderTabContent()}
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default AdminDashboardPage;
