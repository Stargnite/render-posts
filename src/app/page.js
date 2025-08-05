"use client"

import { useEffect, useState } from 'react';

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [expandedPostIds, setExpandedPostIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 10;

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!res.ok) throw new Error('Failed to fetch posts.');
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);


  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchText.toLowerCase())
  );

 
  const totalPages = Math.ceil(posts.length / postsPerPage);
  const start = (currentPage - 1) * postsPerPage;
  const currentPosts = filteredPosts.slice(start, start + postsPerPage);

 
  const togglePost = (postId) => {
    setExpandedPostIds(prev =>
      prev.includes(postId)
        ? prev.filter(id => id !== postId)
        : [...prev, postId]
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto">   
        <input
          type="text"
          placeholder="Search posts by title..."
          className="w-full mb-6 px-4 py-2 border rounded shadow"
          value={searchText}
          onChange={e => {
            setSearchText(e.target.value);
            setCurrentPage(1);
          }}
        />

        
        {loading && <p className="text-center">Loading posts...</p>}
        {error && <p className="text-red-500 text-center">{error}</p>}

       
        {!loading && !error && currentPosts.length === 0 && (
          <p className="text-center text-gray-500">No posts found.</p>
        )}

        {!loading && !error && currentPosts.map(post => (
          <div
            key={post.id}
            className="bg-white shadow rounded mb-4 p-4 border"
          >
            <h2 className="font-semibold text-lg mb-2 capitalize">{post.title}</h2>
            {expandedPostIds.includes(post.id) && (
              <p className="text-gray-700 mb-2">{post.body}</p>
            )}
            <button
              className="text-blue-600 hover:underline text-sm"
              onClick={() => togglePost(post.id)}
            >
              {expandedPostIds.includes(post.id) ? 'View Less' : 'View More'}
            </button>
          </div>
        ))}

       
        {totalPages > 1 && (
          <div className="flex justify-center mt-6 space-x-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 rounded border ${
                  currentPage === i + 1
                    ? 'bg-blue-500 text-white'
                    : 'bg-white text-blue-600'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
