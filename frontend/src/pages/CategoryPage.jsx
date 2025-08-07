import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import apiClient from '../api/axiosConfig';
import Navbar from '../components/Navbar';
import Pagination from '../components/Pagination';
import Footer from '../components/Footer';

function CategoryPage() {
    const [articles, setArticles] = useState([]);
    const [paginationMeta, setPaginationMeta] = useState(null);
    const [loading, setLoading] = useState(true);
    const { categoryName } = useParams();

    const fetchArticlesByCategory = async (page = 1) => {
        try {
            setLoading(true);
           const response = await apiClient.get(`/articles?category=${categoryName}&page=${page}`);
            setArticles(response.data.data);
            setPaginationMeta(response.data);
        } catch (error) {
            console.error(`Gagal mengambil artikel kategori ${categoryName}:`, error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchArticlesByCategory(1);
    }, [categoryName]);

    const handlePageChange = (page) => {
        window.scrollTo(0, 0);
        fetchArticlesByCategory(page);
    };

    // PERBAIKAN: Tambahkan komponen Skeleton di sini
    const ArticleCardSkeleton = () => (
        <div className="bg-white rounded-xl shadow-md animate-pulse">
            <div className="w-full h-48 bg-gray-300 rounded-t-xl"></div>
            <div className="p-5 space-y-4">
                <div className="w-1/4 h-4 bg-gray-300 rounded"></div>
                <div className="w-3/4 h-6 bg-gray-300 rounded"></div>
            </div>
        </div>
    );

    const categoryColors = {
        Politik: 'bg-blue-500',
        Edukasi: 'bg-green-500',
        Olahraga: 'bg-red-500',
        Lifestyle: 'bg-purple-500',
        Properti: 'bg-yellow-500',
        Travel: 'bg-indigo-500',
    };

    const ArticleCard = ({ article }) => (
        <Link to={`/articles/${article.id}`} className="block group overflow-hidden bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 ease-in-out">
            <div className="w-full h-48 bg-gray-200 overflow-hidden rounded-t-xl">
                <img 
                    src={article.image_url || 'https://placehold.co/600x400/d1d5db/374151?text=Gambar'}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out"
                    onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/600x400/d1d5db/374151?text=Error'; }}
                />
            </div>
            <div className="p-5">
                 <span className={`text-white ${categoryColors[article.category] || 'bg-gray-500'} px-3 py-1 text-xs font-bold rounded-full uppercase`}>{article.category}</span>
                <h3 className="font-bold text-lg text-gray-900 mt-3 group-hover:text-blue-600 transition-colors duration-300">{article.title}</h3>
            </div>
        </Link>
    );

    return (
        <div className="bg-slate-100 dark:bg-slate-900 min-h-screen flex flex-col font-sans transition-colors duration-300">
            <Navbar />
            <main className="flex-grow container mx-auto px-4 md:px-6 py-10">
                <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-6">
                    Kategori: <span className="capitalize">{categoryName}</span>
                </h1>
                {loading ? (
                    // PERBAIKAN: Tampilkan Skeleton saat loading
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[...Array(9)].map((_, i) => <ArticleCardSkeleton key={i} />)}
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {articles && articles.length > 0 ? (
                                articles.map(article => (
                                    <ArticleCard key={article.id} article={article} />
                                ))
                            ) : (
                                <p className="text-center text-gray-500 col-span-full">Tidak ada artikel ditemukan di kategori ini.</p>
                            )}
                        </div>
                        <Pagination meta={paginationMeta} onPageChange={handlePageChange} />
                    </>
                )}
            </main>
            <Footer />
        </div>
    );
}

export default CategoryPage;
