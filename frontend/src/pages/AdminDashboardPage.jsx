import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import apiClient from '../api/axiosConfig';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

function AdminDashboardPage() {
    const { user } = useAuth();
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [category, setCategory] = useState('Politik');
    const [imageUrl, setImageUrl] = useState('');
    const [isPublished, setIsPublished] = useState(false);
    const [message, setMessage] = useState('');
    const [articles, setArticles] = useState([]);

    const categories = ['Politik', 'Edukasi', 'Olahraga', 'Lifestyle', 'Properti', 'Travel'];

    const fetchUserArticles = async () => {
        try {
            const response = await apiClient.get('/admin/articles');
            setArticles(response.data);
        } catch (error) {
            console.error("Gagal mengambil artikel:", error);
        }
    };

    useEffect(() => {
        if (user) {
            fetchUserArticles();
        }
    }, [user]);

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
            setCategory('News');
            setImageUrl('');
            setIsPublished(false);
            // Refresh daftar artikel
            fetchUserArticles();
        } catch (error) {
            setMessage('Gagal membuat artikel. Pastikan semua field terisi.');
            console.error(error);
        }
    };

    const handleDelete = async (articleId) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus artikel ini?')) {
            try {
                await apiClient.delete(`/admin/articles/${articleId}`);
                fetchUserArticles();
            } catch (error) {
                console.error("Gagal menghapus artikel:", error);
                alert('Gagal menghapus artikel.');
            }
        }
    };

    return (
        <div className="bg-slate-100 min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow container mx-auto px-6 py-8">
                <h1 className="text-3xl font-bold text-slate-800 mb-6">Welcome, {user?.name}!</h1>
                
                {/* Form untuk Membuat Artikel Baru */}
                <div className="bg-white p-8 rounded-lg shadow-md mb-8">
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

                {/* Daftar Artikel Anda */}
                <div className="bg-white p-8 rounded-lg shadow-md mt-8">
                    <h2 className="text-2xl font-bold mb-4">Artikel Anda</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b">
                                    <th className="p-2">Judul</th>
                                    <th className="p-2">Kategori</th>
                                    <th className="p-2">Status</th>
                                    <th className="p-2">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {articles.map(article => (
                                    <tr key={article.id} className="border-b hover:bg-slate-50">
                                        <td className="p-2">{article.title}</td>
                                        <td className="p-2">{article.category}</td>
                                        <td className="p-2">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${article.is_published ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                {article.is_published ? 'Published' : 'Draft'}
                                            </span>
                                        </td>
                                        <td className="p-2 flex space-x-2">
                                            <Link to={`/admin/articles/${article.id}/edit`} className="text-blue-600 hover:text-blue-800">Edit</Link>
                                            <button onClick={() => handleDelete(article.id)} className="text-red-600 hover:text-red-800">Hapus</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default AdminDashboardPage;
