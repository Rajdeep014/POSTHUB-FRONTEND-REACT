const API = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export interface Post {
  id: string;
  title: string;
  description: string;
  caption: string;
  image?: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
}

interface PostContextType {
  posts: Post[];
  addPost: (post: Omit<Post, 'id' | 'createdAt' | 'updatedAt'>) => Promise<boolean>;
  updatePost: (id: string, post: Partial<Post>) => Promise<boolean>;
  deletePost: (id: string) => Promise<boolean>;
  getUserPosts: (userId: string) => Promise<Post[]>;
  refreshPosts: () => void;
  isLoading: boolean;
}

const PostContext = createContext<PostContextType | undefined>(undefined);

export const usePost = () => {
  const context = useContext(PostContext);
  if (context === undefined) {
    throw new Error('usePost must be used within a PostProvider');
  }
  return context;
};

interface PostProviderProps {
  children: ReactNode;
}

export const PostProvider: React.FC<PostProviderProps> = ({ children }) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load posts from backend on component mount
  React.useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const response = await fetch(API + '/api/posts/public/all');
      if (response.ok) {
        const postsData = await response.json();
        setPosts(postsData);
      }
    } catch (error) {
      console.error('Failed to load posts:', error);
    }
  };

  const addPost = async (newPost: Omit<Post, 'id' | 'createdAt' | 'updatedAt'>): Promise<boolean> => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(API + '/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(newPost),
      });

      if (response.ok) {
        const post = await response.json();
        setPosts(prev => [post, ...prev]);
        setIsLoading(false);
        return true;
      }
      setIsLoading(false);
      return false;
    } catch (error) {
      console.error('Add post error:', error);
      setIsLoading(false);
      return false;
    }
  };

  const updatePost = async (id: string, updateData: Partial<Post>): Promise<boolean> => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8080/api/posts/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(updateData),
      });

      if (response.ok) {
        const updatedPost = await response.json();
        setPosts(prev => prev.map(post => 
          post.id === id ? updatedPost : post
        ));
        setIsLoading(false);
        return true;
      }
      setIsLoading(false);
      return false;
    } catch (error) {
      console.error('Update post error:', error);
      setIsLoading(false);
      return false;
    }
  };

  const deletePost = async (id: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8080/api/posts/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        setPosts(prev => prev.filter(post => post.id !== id));
        setIsLoading(false);
        return true;
      }
      setIsLoading(false);
      return false;
    } catch (error) {
      console.error('Delete post error:', error);
      setIsLoading(false);
      return false;
    }
  };

  const getUserPosts = async (userId: string): Promise<Post[]> => {
    try {
      const response = await fetch(`http://localhost:8080/api/posts/user/${userId}`);
      if (response.ok) {
        return await response.json();
      }
      return [];
    } catch (error) {
      console.error('Failed to load user posts:', error);
      return [];
    }
  };

  const refreshPosts = () => {
    loadPosts();
  };

  const value: PostContextType = {
    posts,
    addPost,
    updatePost,
    deletePost,
    getUserPosts,
    refreshPosts,
    isLoading
  };

  return (
    <PostContext.Provider value={value}>
      {children}
    </PostContext.Provider>
  );
};
