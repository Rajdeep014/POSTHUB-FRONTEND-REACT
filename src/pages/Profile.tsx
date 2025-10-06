import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { usePost } from '../contexts/PostContext';
import type { Post } from '../contexts/PostContext';

const Profile: React.FC = () => {
  const { user, logout } = useAuth();
  const { getUserPosts, addPost, updatePost, deletePost, refreshPosts, isLoading } = usePost();
  const [showAddPost, setShowAddPost] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [userPosts, setUserPosts] = useState<Post[]>([]);
  const [postForm, setPostForm] = useState({
    title: '',
    description: '',
    caption: '',
    image: ''
  });

  useEffect(() => {
    if (user) {
      loadUserPosts();
    }
  }, [user]);

  const loadUserPosts = async () => {
    if (user) {
      const posts = await getUserPosts(user.id);
      setUserPosts(posts);
    }
  };

  const handleAddPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const success = await addPost({
      ...postForm,
      userId: user.id
    });

    if (success) {
      setPostForm({ title: '', description: '', caption: '', image: '' });
      setShowAddPost(false);
      loadUserPosts();
      refreshPosts(); // Refresh all posts on homepage
    }
  };

  const handleUpdatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost) return;

    const success = await updatePost(editingPost.id, postForm);
    if (success) {
      setPostForm({ title: '', description: '', caption: '', image: '' });
      setEditingPost(null);
      loadUserPosts();
      refreshPosts(); // Refresh all posts on homepage
    }
  };

  const handleDeletePost = async (postId: string) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      const success = await deletePost(postId);
      if (success) {
        loadUserPosts();
        refreshPosts(); // Refresh all posts on homepage
      }
    }
  };

  const startEditPost = (post: Post) => {
    setEditingPost(post);
    setPostForm({
      title: post.title,
      description: post.description,
      caption: post.caption,
      image: post.image || ''
    });
  };

  const cancelEdit = () => {
    setEditingPost(null);
    setPostForm({ title: '', description: '', caption: '', image: '' });
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">Please log in to view your profile</h2>
          <Link
            to="/login"
            className="mt-4 inline-block bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
          >
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-custom p-6">
        <div className="text-center">
          <div className="mx-auto h-20 w-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4 shadow-custom">
            <span className="text-2xl font-bold text-white">
              {user.name.charAt(0).toUpperCase()}
            </span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{user.name}</h2>
          <p className="text-gray-600 mb-2">{user.email}</p>
          {user.bio && <p className="text-gray-600 mb-4 text-center">{user.bio}</p>}
        </div>

        <div className="space-y-4">
          <div className="border-t pt-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Account Information</h3>
            <div className="space-y-2">
              <div>
                <label className="block text-sm font-medium text-gray-700">User ID</label>
                <p className="text-sm text-gray-600">{user.id}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <p className="text-sm text-gray-600">{user.name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <p className="text-sm text-gray-600">{user.email}</p>
              </div>
              {user.phone && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">Phone</label>
                  <p className="text-sm text-gray-600">{user.phone}</p>
                </div>
              )}
              {user.location && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">Location</label>
                  <p className="text-sm text-gray-600">{user.location}</p>
                </div>
              )}
              {user.website && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">Website</label>
                  <a 
                    href={user.website} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:underline"
                  >
                    {user.website}
                  </a>
                </div>
              )}
              {user.dateOfBirth && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">Date of Birth</label>
                  <p className="text-sm text-gray-600">{new Date(user.dateOfBirth).toLocaleDateString()}</p>
                </div>
              )}
            </div>
          </div>

          <div className="border-t pt-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Actions</h3>
            <div className="space-y-2">
              <Link
                to="/"
                className="block w-full text-center btn-accent text-white px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex items-center justify-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                  View All Posts
                </div>
              </Link>
              <Link
                to="/dashboard"
                className="block w-full text-center btn-primary text-white px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex items-center justify-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                  </svg>
                  Go to Dashboard
                </div>
              </Link>
              <button
                onClick={logout}
                className="block w-full bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex items-center justify-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Logout
                </div>
              </button>
            </div>
          </div>

          {/* Posts Section */}
          <div className="border-t pt-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">My Posts</h3>
              <button
                onClick={() => setShowAddPost(true)}
                className="btn-accent text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-all duration-300 transform hover:scale-105 text-sm"
              >
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Add Post
                </div>
              </button>
            </div>

            {/* Add/Edit Post Form */}
            {(showAddPost || editingPost) && (
              <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <h4 className="text-md font-semibold text-gray-900 mb-3">
                  {editingPost ? 'Edit Post' : 'Add New Post'}
                </h4>
                <form onSubmit={editingPost ? handleUpdatePost : handleAddPost} className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Title</label>
                    <input
                      type="text"
                      required
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm"
                      value={postForm.title}
                      onChange={(e) => setPostForm({...postForm, title: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Description</label>
                    <textarea
                      rows={3}
                      required
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm"
                      value={postForm.description}
                      onChange={(e) => setPostForm({...postForm, description: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Caption</label>
                    <input
                      type="text"
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm"
                      value={postForm.caption}
                      onChange={(e) => setPostForm({...postForm, caption: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Image URL</label>
                    <input
                      type="url"
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm"
                      value={postForm.image}
                      onChange={(e) => setPostForm({...postForm, image: e.target.value})}
                    />
                  </div>
                  <div className="flex space-x-2">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors text-sm disabled:opacity-50"
                    >
                      {isLoading ? 'Saving...' : (editingPost ? 'Update Post' : 'Add Post')}
                    </button>
                    <button
                      type="button"
                      onClick={editingPost ? cancelEdit : () => setShowAddPost(false)}
                      className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Posts List */}
            <div className="space-y-4">
              {userPosts.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No posts yet. Create your first post!</p>
              ) : (
                userPosts.map((post) => (
                  <div key={post.id} className="bg-white border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-gray-900">{post.title}</h4>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => startEditPost(post)}
                          className="text-blue-600 hover:text-blue-800 text-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeletePost(post.id)}
                          className="text-red-600 hover:text-red-800 text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    <p className="text-gray-700 mb-2">{post.description}</p>
                    {post.caption && (
                      <p className="text-sm text-gray-500 mb-2 italic">"{post.caption}"</p>
                    )}
                    {post.image && (
                      <div className="mb-2">
                        <img 
                          src={post.image} 
                          alt={post.title}
                          className="max-w-full h-48 object-cover rounded-md"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      </div>
                    )}
                    <div className="text-xs text-gray-400">
                      Created: {new Date(post.createdAt).toLocaleDateString()}
                      {post.updatedAt !== post.createdAt && (
                        <span> • Updated: {new Date(post.updatedAt).toLocaleDateString()}</span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
