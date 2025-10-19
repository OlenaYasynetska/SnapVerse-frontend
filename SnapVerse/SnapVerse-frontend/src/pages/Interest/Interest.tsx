import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/Sidebar/Sidebar';
import PhotoBlock from '../../components/PhotoBlock/PhotoBlock';
import { Post } from '../../types';
import './Interest.css';

const Interest: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  // Mock данные с использованием доступных изображений в порядке как на скриншоте
  const explorePosts: Post[] = [
    {
      id: '1',
      author: {
        id: 'user1',
        username: 'car_enthusiast',
        email: 'car_enthusiast@example.com',
        avatar: 'https://via.placeholder.com/40/e91e63/ffffff?text=CE'
      },
      content: 'Luxury car interior',
      images: ['/images/posts/auto.png'],
      location: 'Car Showroom',
      likes: Array.from({ length: 13400 }, (_, i) => `like_${i}`),
      comments: Array.from({ length: 198 }, (_, i) => ({ id: `comment_${i}`, content: '', author: { id: '', username: '', email: '', avatar: '' }, post: '1', createdAt: '', updatedAt: '' })),
      isBookmarked: false,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '2',
      author: {
        id: 'user2',
        username: 'sailor_adventures',
        email: 'sailor_adventures@example.com',
        avatar: 'https://via.placeholder.com/40/28a745/ffffff?text=SA'
      },
      content: 'Ocean journey begins',
      images: ['/images/posts/ship.png'],
      location: 'Mediterranean Sea',
      likes: Array.from({ length: 15600 }, (_, i) => `like_${i}`),
      comments: Array.from({ length: 234 }, (_, i) => ({ id: `comment_${i}`, content: '', author: { id: '', username: '', email: '', avatar: '' }, post: '2', createdAt: '', updatedAt: '' })),
      isBookmarked: false,
      createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '3',
      author: {
        id: 'user3',
        username: 'city_explorer',
        email: 'city_explorer@example.com',
        avatar: 'https://via.placeholder.com/40/dc3545/ffffff?text=CE'
      },
      content: 'City skyline at dusk',
      images: ['/images/posts/citi.png'],
      location: 'New York',
      likes: Array.from({ length: 8900 }, (_, i) => `like_${i}`),
      comments: Array.from({ length: 156 }, (_, i) => ({ id: `comment_${i}`, content: '', author: { id: '', username: '', email: '', avatar: '' }, post: '3', createdAt: '', updatedAt: '' })),
      isBookmarked: false,
      createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '4',
      author: {
        id: 'user4',
        username: 'hiker_adventures',
        email: 'hiker_adventures@example.com',
        avatar: 'https://via.placeholder.com/40/ff9800/ffffff?text=HA'
      },
      content: 'Misty mountain hike',
      images: ['/images/posts/berg.png'],
      location: 'Mountain Trail',
      likes: Array.from({ length: 12500 }, (_, i) => `like_${i}`),
      comments: Array.from({ length: 89 }, (_, i) => ({ id: `comment_${i}`, content: '', author: { id: '', username: '', email: '', avatar: '' }, post: '4', createdAt: '', updatedAt: '' })),
      isBookmarked: false,
      createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '5',
      author: {
        id: 'user5',
        username: 'temple_explorer',
        email: 'temple_explorer@example.com',
        avatar: 'https://via.placeholder.com/40/9c27b0/ffffff?text=TE'
      },
      content: 'Traditional temple architecture',
      images: ['/images/posts/china.png'],
      location: 'Ancient Temple',
      likes: Array.from({ length: 22100 }, (_, i) => `like_${i}`),
      comments: Array.from({ length: 312 }, (_, i) => ({ id: `comment_${i}`, content: '', author: { id: '', username: '', email: '', avatar: '' }, post: '5', createdAt: '', updatedAt: '' })),
      isBookmarked: false,
      createdAt: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '6',
      author: {
        id: 'user6',
        username: 'road_traveler',
        email: 'road_traveler@example.com',
        avatar: 'https://via.placeholder.com/40/28a745/ffffff?text=RT'
      },
      content: 'Endless road adventure',
      images: ['/images/posts/strasse.png'],
      location: 'Desert Highway',
      likes: Array.from({ length: 18700 }, (_, i) => `like_${i}`),
      comments: Array.from({ length: 267 }, (_, i) => ({ id: `comment_${i}`, content: '', author: { id: '', username: '', email: '', avatar: '' }, post: '6', createdAt: '', updatedAt: '' })),
      isBookmarked: false,
      createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '7',
      author: {
        id: 'user7',
        username: 'coffee_master',
        email: 'coffee_master@example.com',
        avatar: 'https://via.placeholder.com/40/795548/ffffff?text=CM'
      },
      content: 'Perfect coffee brewing',
      images: ['/images/posts/kuche.png'],
      location: 'Coffee Shop',
      likes: Array.from({ length: 9800 }, (_, i) => `like_${i}`),
      comments: Array.from({ length: 123 }, (_, i) => ({ id: `comment_${i}`, content: '', author: { id: '', username: '', email: '', avatar: '' }, post: '7', createdAt: '', updatedAt: '' })),
      isBookmarked: false,
      createdAt: new Date(Date.now() - 14 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '8',
      author: {
        id: 'user8',
        username: 'tech_repair',
        email: 'tech_repair@example.com',
        avatar: 'https://via.placeholder.com/40/607d8b/ffffff?text=TR'
      },
      content: 'Electronics repair work',
      images: ['/images/posts/arbeiterin.png'],
      location: 'Tech Workshop',
      likes: Array.from({ length: 11200 }, (_, i) => `like_${i}`),
      comments: Array.from({ length: 145 }, (_, i) => ({ id: `comment_${i}`, content: '', author: { id: '', username: '', email: '', avatar: '' }, post: '8', createdAt: '', updatedAt: '' })),
      isBookmarked: false,
      createdAt: new Date(Date.now() - 16 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '9',
      author: {
        id: 'user9',
        username: 'rainy_walker',
        email: 'rainy_walker@example.com',
        avatar: 'https://via.placeholder.com/40/9c27b0/ffffff?text=RW'
      },
      content: 'Rainy city walk',
      images: ['/images/posts/regner.png'],
      location: 'Urban Street',
      likes: Array.from({ length: 15600 }, (_, i) => `like_${i}`),
      comments: Array.from({ length: 189 }, (_, i) => ({ id: `comment_${i}`, content: '', author: { id: '', username: '', email: '', avatar: '' }, post: '9', createdAt: '', updatedAt: '' })),
      isBookmarked: false,
      createdAt: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '10',
      author: {
        id: 'user10',
        username: 'mountain_hiker',
        email: 'mountain_hiker@example.com',
        avatar: 'https://via.placeholder.com/40/ff5722/ffffff?text=MH'
      },
      content: 'Mountain trail adventure',
      images: ['/images/posts/bergs.png'],
      location: 'Mountain Peak',
      likes: Array.from({ length: 22100 }, (_, i) => `like_${i}`),
      comments: Array.from({ length: 312 }, (_, i) => ({ id: `comment_${i}`, content: '', author: { id: '', username: '', email: '', avatar: '' }, post: '10', createdAt: '', updatedAt: '' })),
      isBookmarked: false,
      createdAt: new Date(Date.now() - 20 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString()
    }
  ];

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return Math.floor(num / 1000000) + 'M';
    } else if (num >= 1000) {
      return Math.floor(num / 1000) + 'K';
    }
    return num.toLocaleString();
  };

  return (
    <div className="interest-layout">
      <Sidebar />
      <div className="interest-content">
        {/* <div className="interest-header">
          <h1>Explore</h1>
          <p>Discover amazing content from around the world</p>
        </div> */}
        
        <div className="posts-grid">
          {explorePosts.map((post, index) => {
            // Определяем размер карточки согласно скриншоту
            // citi.png и strasse.png - большой размер (316,99x635,98)
            // kuche.png, arbeiterin.png, regner.png, bergs.png - маленький размер (316,99x316,99)
            const isLarge = post.images?.[0]?.includes('citi.png') || post.images?.[0]?.includes('strasse.png');
            return (
              <PhotoBlock
                key={post.id}
                post={post}
                onClick={setSelectedPost}
                size={isLarge ? 'large' : 'small'}
              />
            );
          })}
        </div>

        {selectedPost && (
          <div className="post-modal" onClick={() => setSelectedPost(null)}>
            <div className="post-modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="post-modal-header">
                <div className="post-user">
                  <img 
                    src={selectedPost.author.avatar} 
                    alt={selectedPost.author.username}
                    className="user-avatar"
                  />
                  <div className="post-user-info">
                    <h3>{selectedPost.author.username}</h3>
                    <p>{selectedPost.location}</p>
                  </div>
                </div>
                <button 
                  className="close-btn"
                  onClick={() => setSelectedPost(null)}
                >
                  ×
                </button>
              </div>
              
              <div className="post-modal-image">
                <img
                  src={selectedPost.images?.[0] || '/images/posts/wood.png'}
                  alt={selectedPost.content || 'Post image'}
                />
              </div>
              
              <div className="post-modal-footer">
                <div className="post-actions">
                  <button className="action-btn">
                    <img src="/images/icons/heart.svg" alt="Like" className="action-icon" />
                  </button>
                  <button className="action-btn">
                    <img src="/images/icons/Coments.svg" alt="Comment" className="action-icon" />
                  </button>
                  <button className="action-btn">
                    <img src="/images/icons/notification.svg" alt="Share" className="action-icon" />
                  </button>
                </div>
                <div className="post-likes">
                  <span>{formatNumber(selectedPost.likes?.length || 0)} likes</span>
                </div>
                <div className="post-caption">
                  <strong>{selectedPost.author.username}</strong> {selectedPost.content}
                </div>
                <div className="post-comments">
                  <Link to={`/post/${selectedPost.id}`}>
                    View all comments ({formatNumber(selectedPost.comments?.length || 0)})
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Footer */}
      <div className="interest-footer">
        <div className="footer-nav">
          <Link to="/" className="footer-link">Home</Link>
          <Link to="/search" className="footer-link">Search</Link>
          <Link to="/interest" className="footer-link">Explore</Link>
          <Link to="/messages" className="footer-link">Messages</Link>
          <Link to="/notifications" className="footer-link">Notifications</Link>
          <Link to="/add-post" className="footer-link">Create</Link>
        </div>
        <div className="footer-copyright">
          © 2024 ICHgram
        </div>
      </div>
    </div>
  );
};

export default Interest;

