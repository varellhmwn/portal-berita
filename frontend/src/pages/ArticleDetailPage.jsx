import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import apiClient from '../api/axiosConfig';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function ArticleDetailPage() {
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    // State baru untuk pesan error yang lebih spesifik
    const [errorMessage, setErrorMessage] = useState('');
    const { id } = useParams();

    useEffect(() => {
        const fetchArticle = async () => {
            try {
                setLoading(true);
                setErrorMessage(''); // Reset pesan error setiap kali fetch
                const response = await apiClient.get(`/articles/${id}`);
                setArticle(response.data);
            } catch (error) {
                console.error("Failed to fetch article:", error);
                // PERBAIKAN: Cek jika errornya adalah 404 (Not Found)
                if (error.response && error.response.status === 404) {
                    setErrorMessage('Artikel tidak ditemukan atau mungkin masih dalam bentuk draf.');
                } else {
                    setErrorMessage('Terjadi kesalahan saat memuat artikel.');
                }
            } finally {
                setLoading(false);
            }
        };

        fetchArticle();
    }, [id]);

    // Tampilan saat loading
    if (loading) {
        return (
            <div className="bg-gray-100 min-h-screen flex flex-col">
                <Navbar />
                <main className="flex-grow flex items-center justify-center">
                    <p className="text-center text-gray-500">Loading...</p>
                </main>
                <Footer />
            </div>
        );
    }

    // Tampilan jika ada error atau artikel tidak ditemukan
    if (!article) {
        return (
             <div className="bg-gray-100 min-h-screen flex flex-col">
                <Navbar />
                <main className="flex-grow flex items-center justify-center">
                    <p className="text-center text-red-500 font-semibold">{errorMessage || 'Artikel tidak ditemukan.'}</p>
                </main>
                <Footer />
            </div>
        );
    }

    // Tampilan jika artikel berhasil dimuat
    return (
        <div className="bg-gray-100 min-h-screen flex flex-col font-sans">
            <Navbar />
            <main className="flex-grow container mx-auto px-6 py-8">
                <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6 md:p-10">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">{article.title}</h1>
                    <div className="text-sm text-gray-500 mb-6">
                        <span>Dipublikasikan pada: {new Date(article.published_at).toLocaleDateString("id-ID", { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                    <div className="w-full h-64 md:h-96 bg-gray-200 rounded-lg mb-8 overflow-hidden">
                        <img 
                            src={article.image_url || 'https://placehold.co/800x600/d1d5db/374151?text=Gambar'}
                            alt={article.title}
                            className="w-full h-full object-cover"
                            onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/800x600/d1d5db/374151?text=Error'; }}
                        />
                    </div>
                    <div className="prose prose-lg max-w-none text-gray-800 leading-relaxed">
                        <p style={{ whiteSpace: 'pre-wrap' }}>{article.content}</p>
                    </div>
                    <div className="mt-12 border-t pt-8">
                        <h3 className="text-2xl font-bold text-gray-800 mb-4">Komentar</h3>
                        <textarea className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" rows="4" placeholder="Tambahkan komentar..."></textarea>
                        <button className="mt-3 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Kirim</button>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default ArticleDetailPage;
