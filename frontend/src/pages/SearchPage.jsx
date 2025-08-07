import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import apiClient from '../api/axiosConfig';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Pagination from '../components/Pagination';

function SearchPage() {
    const [articles, setArticles] = useState([]);
    const [paginationMeta, setPaginationMeta] = useState(null);
    const [loading, setLoading] = useState(true);
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q');

    const fetchSearchResults = async (page = 1) => {
        if (!query) {
            setArticles([]);
            setLoading(false);
            return;
        }
        try {
            setLoading(true);
            const response = await apiClient.get(`/articles?search=${query}&page=${page}`);
            setArticles(response.data.data);
            setPaginationMeta(response.data);
        } catch (error) {
            console.error("Gagal melakukan pencarian:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSearchResults(1);
    }, [query]);

    const handlePageChange = (page) => {
        window.scrollTo(0, 0);
        fetchSearchResults(page);
    };

    const ArticleCardSkeleton = () => (
        <div className="bg-white rounded-xl shadow-md animate-pulse">
            <div className="w-full h-48 bg-gray-300 rounded-t-xl"></div>
            <div className="p-5 space-y-4">
                <div className="w-1/4 h-4 bg-gray-300 rounded"></div>
                <div className="w-3/4 h-6 bg-gray-300 rounded"></div>
            </div>
        </div>
    );

    // PERBAIKAN: Tambahkan objek categoryColors yang hilang
    const categoryColors = {
        News: 'bg-blue-500',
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
                />
            </div>
            <div className="p-5">
                <span className={`text-white ${categoryColors[article.category] || 'bg-gray-500'} px-3 py-1 text-xs font-bold rounded-full uppercase`}>{article.category}</span>
                <h3 className="font-bold text-lg text-gray-900 mt-3 group-hover:text-blue-600 transition-colors duration-300">{article.title}</h3>
            </div>
        </Link>
    );

    return (
        <div className="bg-gray-100 min-h-screen flex flex-col font-sans">
            <Navbar />
            <main className="flex-grow container mx-auto px-4 md:px-6 py-10">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">
                    Hasil Pencarian untuk: <span className="text-blue-600">"{query}"</span>
                </h1>
                {loading ? (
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
                                <p className="text-center text-gray-500 col-span-full">Tidak ada artikel yang cocok dengan pencarian Anda.</p>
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

export default SearchPage;