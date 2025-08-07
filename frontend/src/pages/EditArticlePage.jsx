import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import apiClient from '../api/axiosConfig';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function EditArticlePage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [article, setArticle] = useState(null);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [category, setCategory] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [isPublished, setIsPublished] = useState(false);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(true);

    const categories = ['News', 'Edukasi', 'Olahraga', 'Lifestyle', 'Properti', 'Travel'];

    useEffect(() => {
        // Ambil data artikel yang akan diedit
        apiClient.get(`/admin/articles/${id}`)
            .then(response => {
                const articleData = response.data;
                setArticle(articleData);
                setTitle(articleData.title);
                setContent(articleData.content);
                setCategory(articleData.category);
                setImageUrl(articleData.image_url || '');
                setIsPublished(articleData.is_published);
                setLoading(false);
            })
            .catch(error => {
                console.error("Gagal mengambil artikel:", error);
                setLoading(false);
            });
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        try {
            await apiClient.put(`/admin/articles/${id}`, {
                title,
                content,
                category,
                image_url: imageUrl,
                is_published: isPublished,
            });
            setMessage('Artikel berhasil diperbarui!');
            // Kembali ke dasbor setelah 2 detik
            setTimeout(() => navigate('/admin/dashboard'), 2000);
        } catch (error) {
            setMessage('Gagal memperbarui artikel.');
            console.error(error);
        }
    };

    if (loading) return <div>Loading...</div>;
    if (!article) return <div>Artikel tidak ditemukan.</div>;

    return (
        <div className="bg-slate-100 min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow container mx-auto px-6 py-8">
                <div className="bg-white p-8 rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold mb-4">Edit Artikel</h2>
                    <form onSubmit={handleSubmit}>
                        {/* Form fields (sama seperti create, tapi sudah terisi) */}
                        <div className="mb-4">
                            <label htmlFor="title" className="block text-slate-700 font-bold mb-2">Judul</label>
                            <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="shadow border rounded w-full py-2 px-3" required />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="image_url" className="block text-slate-700 font-bold mb-2">URL Gambar</label>
                            <input type="url" id="image_url" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="shadow border rounded w-full py-2 px-3" />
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
                                <span className="ml-2 text-slate-700">Publikasikan?</span>
                            </label>
                        </div>
                        <button type="submit" className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded">
                            Simpan Perubahan
                        </button>
                        {message && <p className="mt-4 text-green-600">{message}</p>}
                    </form>
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default EditArticlePage;