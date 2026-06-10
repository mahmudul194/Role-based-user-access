'use client';
import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const { data } = await api.get('/posts');
      setPosts(data);
    } catch (error) {
      console.error('Failed to fetch posts');
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    try {
      await api.post('/posts', { title, content });
      setTitle('');
      setContent('');
      fetchPosts();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to create post');
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/posts/${id}`);
      fetchPosts();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete post');
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-8 px-4">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Community Feed</h1>
      
      {user?.role === 'Regular User' && (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
          <h3 className="text-xl font-semibold mb-4 text-gray-800">Create a Post</h3>
          <form onSubmit={handleCreatePost} className="space-y-4">
            <input 
              type="text" 
              placeholder="Post Title" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded focus:border-blue-500 outline-none text-gray-900"
              required
            />
            <textarea 
              placeholder="What's on your mind?" 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded focus:border-blue-500 outline-none text-gray-900 h-24"
              required
            />
            <button type="submit" className="bg-blue-600 text-white px-5 py-2.5 rounded hover:bg-blue-700 font-medium">
              Post
            </button>
          </form>
        </div>
      )}

      <div className="space-y-6 pb-12">
        {posts.map(post => (
          <div key={post._id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex justify-between items-start mb-2">
              <Link href={`/post/${post._id}`}>
                <h3 className="text-xl font-bold text-blue-600 hover:underline">{post.title}</h3>
              </Link>
              {(user?.role === 'Super Admin' || user?.role === 'Moderator' || user?.id === post.author?._id) && (
                <button onClick={() => handleDelete(post._id)} className="text-red-500 hover:text-red-700 text-sm font-medium">
                  Delete
                </button>
              )}
            </div>
            <p className="text-gray-700 mb-6">{post.content}</p>
            <div className="flex justify-between items-center text-sm text-gray-500 mt-4 pt-4 border-none">
              <div>
                Posted by {post.author?.username} <span className="ml-1 bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">{post.author?.role}</span>
              </div>
              <Link href={`/post/${post._id}`} className="text-blue-600 hover:underline font-medium">
                View / Add Comments &rarr;
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
