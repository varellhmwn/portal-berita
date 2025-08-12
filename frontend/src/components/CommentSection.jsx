import React, { useState, useEffect } from 'react';
import { FaReply, FaEdit, FaTrash, FaUser } from 'react-icons/fa';
import apiClient from '../api/axiosConfig';

const CommentSection = ({ articleId, isAuthenticated, currentUser }) => {
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [replyTo, setReplyTo] = useState(null);
    const [editingComment, setEditingComment] = useState(null);
    const [editContent, setEditContent] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Fetch comments
    const fetchComments = async () => {
        try {
            setLoading(true);
            setError('');
            console.log('Fetching comments for article:', articleId);
            const response = await apiClient.get(`/articles/${articleId}/comments`);
            console.log('Comments response:', response.data);
            setComments(response.data);
        } catch (error) {
            console.error('Error fetching comments:', error);
            setError('Gagal memuat komentar: ' + (error.response?.data?.message || error.message));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (articleId) {
            fetchComments();
        }
    }, [articleId]);

    // Submit new comment
    const handleSubmitComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        try {
            setLoading(true);
            setError('');
            console.log('Submitting comment:', { content: newComment, parent_id: replyTo?.id || null });
            
            const response = await apiClient.post(`/articles/${articleId}/comments`, {
                content: newComment,
                parent_id: replyTo?.id || null
            });

            console.log('Comment submitted successfully:', response.data);
            setNewComment('');
            setReplyTo(null);
            fetchComments(); // Refresh comments
        } catch (error) {
            console.error('Error posting comment:', error);
            setError('Gagal menambahkan komentar: ' + (error.response?.data?.message || error.message));
        } finally {
            setLoading(false);
        }
    };

    // Update comment
    const handleUpdateComment = async (commentId) => {
        if (!editContent.trim()) return;

        try {
            setLoading(true);
            setError('');
            await apiClient.put(`/comments/${commentId}`, {
                content: editContent
            });

            setEditingComment(null);
            setEditContent('');
            fetchComments(); // Refresh comments
        } catch (error) {
            console.error('Error updating comment:', error);
            setError('Gagal memperbarui komentar: ' + (error.response?.data?.message || error.message));
        } finally {
            setLoading(false);
        }
    };

    // Delete comment
    const handleDeleteComment = async (commentId) => {
        if (!window.confirm('Apakah Anda yakin ingin menghapus komentar ini?')) return;

        try {
            setLoading(true);
            setError('');
            await apiClient.delete(`/comments/${commentId}`);
            fetchComments(); // Refresh comments
        } catch (error) {
            console.error('Error deleting comment:', error);
            setError('Gagal menghapus komentar: ' + (error.response?.data?.message || error.message));
        } finally {
            setLoading(false);
        }
    };

    // Render comment item
    const renderComment = (comment, isReply = false) => (
        <div key={comment.id} className={`bg-gray-50 rounded-lg p-4 mb-4 ${isReply ? 'ml-8 border-l-2 border-blue-200' : ''}`}>
            <div className="flex items-start justify-between">
                <div className="flex items-center mb-2">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-semibold mr-3">
                        {comment.user?.name?.charAt(0)?.toUpperCase() || <FaUser />}
                    </div>
                    <div>
                        <p className="font-semibold text-gray-800">{comment.user?.name || 'Anonymous'}</p>
                        <p className="text-xs text-gray-500">
                            {new Date(comment.created_at).toLocaleDateString('id-ID', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                            })}
                        </p>
                    </div>
                </div>
                
                {isAuthenticated && (currentUser?.id === comment.user_id || currentUser?.role === 'admin') && (
                    <div className="flex space-x-2">
                        <button
                            onClick={() => {
                                setEditingComment(comment.id);
                                setEditContent(comment.content);
                            }}
                            className="text-blue-600 hover:text-blue-800 text-sm"
                        >
                            <FaEdit />
                        </button>
                        <button
                            onClick={() => handleDeleteComment(comment.id)}
                            className="text-red-600 hover:text-red-800 text-sm"
                        >
                            <FaTrash />
                        </button>
                    </div>
                )}
            </div>

            {editingComment === comment.id ? (
                <div className="mt-3">
                    <textarea
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        rows="3"
                    />
                    <div className="flex space-x-2 mt-2">
                        <button
                            onClick={() => handleUpdateComment(comment.id)}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
                            disabled={loading}
                        >
                            Simpan
                        </button>
                        <button
                            onClick={() => {
                                setEditingComment(null);
                                setEditContent('');
                            }}
                            className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 text-sm"
                        >
                            Batal
                        </button>
                    </div>
                </div>
            ) : (
                <p className="text-gray-700 leading-relaxed">{comment.content}</p>
            )}

            {isAuthenticated && !isReply && (
                <button
                    onClick={() => setReplyTo(comment)}
                    className="mt-3 text-blue-600 hover:text-blue-800 text-sm flex items-center"
                >
                    <FaReply className="mr-1" />
                    Balas
                </button>
            )}

            {/* Render replies */}
            {comment.replies && comment.replies.length > 0 && (
                <div className="mt-4">
                    {comment.replies.map(reply => renderComment(reply, true))}
                </div>
            )}
        </div>
    );

    return (
        <div className="mt-12 border-t pt-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Komentar ({comments.length})</h3>
            
            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                </div>
            )}

            {/* Comment form */}
            {isAuthenticated ? (
                <div className="mb-8">
                    {replyTo && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                            <p className="text-sm text-blue-800">
                                Membalas komentar dari <strong>{replyTo.user?.name}</strong>
                            </p>
                            <button
                                onClick={() => setReplyTo(null)}
                                className="text-blue-600 hover:text-blue-800 text-sm mt-1"
                            >
                                Batal balas
                            </button>
                        </div>
                    )}
                    
                    <form onSubmit={handleSubmitComment}>
                        <textarea
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder={replyTo ? "Tulis balasan..." : "Tambahkan komentar..."}
                            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            rows="4"
                            disabled={loading}
                        />
                        <div className="flex justify-between items-center mt-3">
                            <button
                                type="submit"
                                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                                disabled={loading || !newComment.trim()}
                            >
                                {loading ? 'Mengirim...' : (replyTo ? 'Kirim Balasan' : 'Kirim Komentar')}
                            </button>
                        </div>
                    </form>
                </div>
            ) : (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-8">
                    <p className="text-gray-600 text-center">
                        Silakan <a href="/login" className="text-blue-600 hover:text-blue-800 font-semibold">login</a> untuk menambahkan komentar.
                    </p>
                </div>
            )}

            {/* Comments list */}
            <div className="space-y-4">
                {loading && comments.length === 0 ? (
                    <div className="text-center py-8">
                        <p className="text-gray-500">Memuat komentar...</p>
                    </div>
                ) : comments.length === 0 ? (
                    <div className="text-center py-8">
                        <p className="text-gray-500">Belum ada komentar. Jadilah yang pertama berkomentar!</p>
                    </div>
                ) : (
                    comments.map(comment => renderComment(comment))
                )}
            </div>
        </div>
    );
};

export default CommentSection;
