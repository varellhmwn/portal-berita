import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import apiClient from '../api/axiosConfig';
import Navbar from '../components/Navbar';
import Pagination from '../components/Pagination';
import Footer from '../components/Footer';
import TrendingSidebar from '../components/TrendingSidebar';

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

    const SkeletonLoader = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl shadow-xl animate-pulse overflow-hidden">
                    <div className="w-full h-52 bg-slate-200"></div>
                    <div className="p-6 space-y-4">
                        <div className="w-1/3 h-5 bg-slate-200 rounded"></div>
                        <div className="w-full h-6 bg-slate-200 rounded"></div>
                    </div>
                </div>
            ))}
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
        <Link to={`/articles/${article.id}`} className="group bg-white rounded-2xl shadow-2xl hover:shadow-3xl transition-shadow duration-500 ease-in-out overflow-hidden transform hover:scale-105 hover:translate-y-3">
            <div className="w-full h-80 bg-gray-200 overflow-hidden rounded-t-2xl">
                <img
                    src={article.image_url || 'https://placehold.co/600x400/e2e8f0/475569?text=Gambar'}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300 ease-in-out"
                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/e2e8f0/475569?text=Error'; }}
                />
            </div>
            <div className="p-6 space-y-4">
                <span className={`text-white ${categoryColors[article.category] || 'bg-gray-500'} px-6 py-2 text-xs font-bold rounded-full uppercase`}>
                    {article.category}
                </span>
                <h3 className="font-bold text-2xl text-gray-900 group-hover:text-teal-600 transition-colors duration-300">{article.title}</h3>
                <p className="text-sm text-gray-600">{article.content.substring(0, 150)}...</p>
            </div>
        </Link>
    );

    return (
        <div className="bg-gray-50 min-h-screen font-sans flex flex-col">
            <Navbar />
            <main className="flex-grow container mx-auto px-4 md:px-6 py-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
                    <div className="col-span-3">
                        <h2 className="text-3xl font-extrabold text-slate-900 mb-6 text-left">
                            Kategori: <span className="capitalize text-indigo-600">{categoryName}</span>
                        </h2>

                        {loading ? (
                            <SkeletonLoader />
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
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default CategoryPage;
