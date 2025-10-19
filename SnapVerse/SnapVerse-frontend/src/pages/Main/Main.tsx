import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/Sidebar/Sidebar';
import PostCard from '../../components/PostCard/PostCard';
import Button from '../../components/Button/Button';
import { Post } from '../../types';
import { postService } from '../../services/postService';
import './Main.css';

const Main: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadPosts = useCallback(async () => {
    try {
      setLoading(true);
      const response = await postService.getFeed(page, 10);
      
      // response уже является PaginatedResponse<Post>
      if (page === 1) {
        setPosts(response.data || []);
      } else {
        setPosts(prev => [...prev, ...(response.data || [])]);
      }
      setHasMore(response.pagination.page < response.pagination.pages);
    } catch (err: any) {
      setError(err.message || 'Failed to load posts');
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    if (isAuthenticated) {
      loadPosts();
    }
  }, [isAuthenticated, loadPosts]);

  const handleLike = async (postId: string) => {
    try {
      const response = await postService.likePost(postId);
      if (response.status === 'success') {
        setPosts(prev => prev.map(post => 
          post.id === postId 
            ? { ...post, likes: response.data?.likes || [] }
            : post
        ));
      }
    } catch (err) {
      console.error('Failed to like post:', err);
    }
  };

  const handleComment = (postId: string) => {
    // Navigate to post detail or open comment modal
    console.log('Open comments for post:', postId);
  };

  const handleShare = (postId: string) => {
    // Implement share functionality
    console.log('Share post:', postId);
  };

  const handleBookmark = async (postId: string) => {
    try {
      // Пока просто переключаем состояние локально
      // TODO: Добавить API endpoint для закладок
      setPosts(prev => prev.map(post => 
        post.id === postId 
          ? { ...post, isBookmarked: !post.isBookmarked }
          : post
      ));
    } catch (err) {
      console.error('Failed to bookmark post:', err);
    }
  };

  const loadMore = () => {
    if (!loading && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  // Mock data for development - matching Figma design
  const mockPosts: Post[] = [
    {
      id: '1',
      author: {
        id: 'user1',
        username: 'sashaa',
        email: 'sashaa@example.com',
        avatar: 'https://via.placeholder.com/40/007bff/ffffff?text=SA'
      },
      content: 'sashaa It\'s golden, Ponyboy!',
      images: ['/images/posts/wood.png'],
      location: undefined,
      likes: Array.from({ length: 101824 }, (_, i) => `like_${i}`),
      comments: Array.from({ length: 732 }, (_, i) => ({ id: `comment_${i}`, content: '', author: { id: '', username: '', email: '', avatar: '' }, post: '1', createdAt: '', updatedAt: '' })),
      isBookmarked: false,
      createdAt: new Date(Date.now() - 2 * 7 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '2',
      author: {
        id: 'user2',
        username: 'nature_lover',
        email: 'nature_lover@example.com',
        avatar: 'https://via.placeholder.com/40/28a745/ffffff?text=NL'
      },
      content: 'nature_lover Golden hour magic ✨ #goldenhour #trees #autumn',
      images: ['/images/posts/wood.png'],
      location: 'Forest Park',
      likes: Array.from({ length: 50000 }, (_, i) => `like_${i}`),
      comments: Array.from({ length: 1200 }, (_, i) => ({ id: `comment_${i}`, content: '', author: { id: '', username: '', email: '', avatar: '' }, post: '2', createdAt: '', updatedAt: '' })),
      isBookmarked: false,
      createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '3',
      author: {
        id: 'user3',
        username: 'photo_artist',
        email: 'photo_artist@example.com',
        avatar: 'https://via.placeholder.com/40/dc3545/ffffff?text=PA'
      },
      content: 'photo_artist The beauty of autumn never gets old 🍂 #photography #autumn #nature',
      images: ['/images/posts/wood.png'],
      location: 'Central Park',
      likes: Array.from({ length: 75000 }, (_, i) => `like_${i}`),
      comments: Array.from({ length: 800 }, (_, i) => ({ id: `comment_${i}`, content: '', author: { id: '', username: '', email: '', avatar: '' }, post: '3', createdAt: '', updatedAt: '' })),
      isBookmarked: false,
      createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '4',
      author: {
        id: 'user4',
        username: 'tree_hugger',
        email: 'tree_hugger@example.com',
        avatar: 'https://via.placeholder.com/40/ff9800/ffffff?text=TH'
      },
      content: 'tree_hugger These ancient giants hold so much wisdom 🌳 #trees #wisdom #peace',
      images: ['/images/posts/wood.png'],
      location: 'Redwood Forest',
      likes: Array.from({ length: 25000 }, (_, i) => `like_${i}`),
      comments: Array.from({ length: 400 }, (_, i) => ({ id: `comment_${i}`, content: '', author: { id: '', username: '', email: '', avatar: '' }, post: '4', createdAt: '', updatedAt: '' })),
      isBookmarked: false,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString()
    }
  ];

  // Use mock data for demo - ограничиваем до 4 постов для сетки 2x2
  const displayPosts = mockPosts.slice(0, 4);

  if (!isAuthenticated) {
    return (
      <div className="main-layout">
        <div className="main-content">
          <div className="welcome-message">
            <h1>Welcome to SnapVerse</h1>
            <p>Please log in to see posts from your friends</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="main-layout">
      <Sidebar />
      <div className="main-content">
        <div className="feed-container">
          <div className="post-feed">
            {error && (
              <div className="error-message">
                {error}
              </div>
            )}
            
            {displayPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onLike={handleLike}
                onComment={handleComment}
                onShare={handleShare}
                onBookmark={handleBookmark}
              />
            ))}
            
            {loading && (
              <div className="loading-message">
                Loading posts...
              </div>
            )}
            
            {hasMore && !loading && (
              <div className="load-more-container">
                <Button
                  variant="secondary"
                  onClick={loadMore}
                  fullWidth
                >
                  Load More Posts
                </Button>
              </div>
            )}
          </div>

          {!hasMore && !loading && displayPosts.length > 0 && (
            <div className="end-of-feed">
              <div className="end-icon">
                <img 
                  src="/images/icons/V.svg" 
                  alt="All updates viewed" 
                  style={{ width: '83px', height: '84px' }}
                />
              </div>
              <h3>You've seen all the updates</h3>
              <p>You've viewed all new publications</p>
            </div>
          )}
        </div>
        
        {/* Bottom Navigation */}
        <div className="bottom-navigation">
          <div className="bottom-nav-links">
            <Link to="/" className="bottom-nav-link">Home</Link>
            <Link to="/search" className="bottom-nav-link">Search</Link>
            <Link to="/interest" className="bottom-nav-link">Explore</Link>
            <Link to="/messages" className="bottom-nav-link">Messages</Link>
            <Link to="/notifications" className="bottom-nav-link">Notifications</Link>
            <Link to="/add-post" className="bottom-nav-link">Create</Link>
          </div>
          <div className="copyright">
            © 2024 ICHGRAM
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;
