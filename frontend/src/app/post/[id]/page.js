'use client';
import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { useParams, useRouter } from 'next/navigation';

export default function PostDetail() {
  const params = useParams();
  const router = useRouter();
  const postId = params.id;

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    if (postId) {
      fetchPost();
      fetchComments();
    }
  }, [postId]);

  const fetchPost = async () => {
    try {
      const { data } = await api.get('/posts');
      const found = data.find(p => p._id === postId);
      setPost(found);
    } catch (error) {
      console.error('Failed to fetch post');
    }
  };

  const fetchComments = async () => {
    try {
      const { data } = await api.get(`/comments/post/${postId}`);
      setComments(data);
    } catch (error) {
      console.error('Failed to fetch comments');
    }
  };

  const handleCreateComment = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/comments/post/${postId}`, { content: newComment });
      setNewComment('');
      fetchComments();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to add comment');
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await api.delete(`/comments/${commentId}`);
      fetchComments();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete comment');
    }
  };

  if (!post) return <div className="text-center mt-10 text-gray-600">Loading...</div>;

  const isPostOwner = user?.id === post.author?._id;

  return (
    <div className="max-w-3xl mx-auto mt-8 px-4 pb-12">
      <button onClick={() => router.push('/')} className="text-blue-600 hover:underline mb-6 font-medium inline-block">&larr; Back to Feed</button>
      
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">{post.title}</h1>
        <p className="text-gray-800 leading-relaxed mb-6">{post.content}</p>
        <hr className="my-4 border-gray-200" />
        <p className="text-sm text-gray-500">
          Author: {post.author?.username} ({post.author?.role})
        </p>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-bold mb-4 text-gray-800">Comments</h3>

        {user?.role === 'Regular User' && (
          <form onSubmit={handleCreateComment} className="mb-8">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment..."
              className="w-full p-3 border border-gray-300 rounded focus:border-blue-500 outline-none text-gray-900 mb-2 resize-y"
              rows="3"
              required
            ></textarea>
            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 font-medium">
              Comment
            </button>
          </form>
        )}

        <div className="space-y-4">
          {comments.map(comment => (
            <div key={comment._id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-2">
                <p className="text-sm">
                  <span className="font-bold text-gray-800">{comment.author?.username}</span>
                  <span className="ml-2 text-gray-500">({comment.author?.role})</span>
                </p>
                {(user?.role === 'Super Admin' || user?.role === 'Moderator' || user?.id === comment.author?._id || isPostOwner) && (
                  <button onClick={() => handleDeleteComment(comment._id)} className="text-red-400 hover:text-red-600 text-sm ml-4 font-medium transition-colors">
                    Delete
                  </button>
                )}
              </div>
              <p className="text-gray-800">{comment.content}</p>
            </div>
          ))}
          {comments.length === 0 && <p className="text-gray-500 mt-4">No comments yet.</p>}
        </div>
      </div>
    </div>
  );
}
