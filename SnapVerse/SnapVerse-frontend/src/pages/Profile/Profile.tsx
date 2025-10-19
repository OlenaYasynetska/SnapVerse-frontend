import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar/Sidebar';
import Button from '../../components/Button/Button';
import { postService } from '../../services/postService';
import { Post } from '../../types';
import './Profile.css';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const [isFollowing, setIsFollowing] = useState(true); // Начальное состояние - подписан
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Mock данные пользователя
  const user = {
    id: 'itcareerhub',
    username: 'itcareerhub',
    email: 'itcareerhub@example.com',
    fullName: 'IT Career Hub',
    bio: '• Гарантия помощи с трудоустройством в ведущие IT-компании\n• Выпускники зарабатывают от 45к евро\nБЕСПЛАТНАЯ... more',
    website: 'bit.ly/3rpilbh',
    avatar: '/images/logo/ICH.png',
    followersCount: 9993,
    followingCount: 59,
    postsCount: 129,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  // Mock данные постов с локальными изображениями
  const mockPosts = [
    {
      id: '1',
      content: 'Проект с участием выпускников IT Career Hub\nБудет представлен на Web Summit 2024 в Лиссабоне!',
      images: ['/images/posts/Post_1.png'],
      author: user,
      location: '',
      likes: [],
      comments: [],
      isBookmarked: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '2',
      content: 'Получите инструкцию к поиску работы в Германии',
      images: ['/images/posts/Post_2.png'],
      author: user,
      location: '',
      likes: [],
      comments: [],
      isBookmarked: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '3',
      content: '',
      images: ['/images/posts/Post_3.png'],
      author: user,
      location: '',
      likes: [],
      comments: [],
      isBookmarked: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '4',
      content: 'Какие бонусы получают наши студенты?',
      images: ['/images/posts/Post_4.png'],
      author: user,
      location: '',
      likes: [],
      comments: [],
      isBookmarked: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '5',
      content: 'Хотите в IT, но думаете, что это скучно и сложно?\nСтаньте Data Analyst за 10 месяцев и скука вам не грозит!',
      images: ['/images/posts/Post_5.png'],
      author: user,
      location: '',
      likes: [],
      comments: [],
      isBookmarked: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '6',
      content: 'Студентка с тремя детьми и большой мечтой',
      images: ['/images/posts/Post_6.png'],
      author: user,
      location: '',
      likes: [],
      comments: [],
      isBookmarked: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ];

  // Загрузка постов пользователя
  useEffect(() => {
    const loadUserPosts = async () => {
      try {
        setLoading(true);
        const response = await postService.getUserPosts(user.id, 1, 6);
        setPosts(response.data);
      } catch (error) {
        console.error('Ошибка загрузки постов:', error);
        // Fallback к mock данным с локальными изображениями
        setPosts(mockPosts);
      } finally {
        setLoading(false);
      }
    };

    loadUserPosts();
  }, [user.id]);

  // const posts = [
  //   {
  //     id: 1,
  //     image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=300&h=300&fit=crop',
  //     overlay: 'Проект с участием выпускников IT Career Hub\nБудет представлен на Web Summit 2024 в Лиссабоне!',
  //     hasMultiple: true
  //   },
  //   {
  //     id: 2,
  //     image: 'https://images.unsplash.com/photo-1519681393784-d1203679338?w=300&h=300&fit=crop',
  //     overlay: 'Получите инструкцию к поиску работы в Германии'
  //   },
  //   {
  //     id: 3,
  //     image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop',
  //     overlay: ''
  //   },
  //   {
  //     id: 4,
  //     image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=300&fit=crop',
  //     overlay: 'Какие бонусы получают наши студенты?'
  //   },
  //   {
  //     id: 5,
  //     image: 'https://images.unsplash.com/photo-1464822759895-a4bb8be1c4c0?w=300&h=300&fit=crop',
  //     overlay: 'Хотите в IT, но думаете, что это скучно и сложно?\nСтаньте Data Analyst за 10 месяцев и скука вам не грозит!'
  //   },
  //   {
  //     id: 6,
  //     image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=300&h=300&fit=crop',
  //     overlay: 'Студентка с тремя детьми и большой мечтой',
  //     hasFlag: true
  //   }
  // ];

  const handleEditProfile = () => {
    navigate('/edit-profile');
  };

  const handleMessage = () => {
    console.log('Открыть сообщения');
  };

  return (
    <div className="profile-layout">
      <Sidebar />
      <div className="profile-content">
        <div className="profile-container">
          {/* Profile Header */}
          <div className="profile-header">
            <div className="profile-avatar-container">
              <div className="profile-avatar-wrapper">
                <img 
                  src={user.avatar} 
                  alt={user.username} 
                  className="profile-avatar"
                />
              </div>
            </div>
            
            <div className="profile-info">
              <div className="profile-username-section">
                <h1 className="profile-username">{user.username}</h1>
                <div className="profile-actions">
                  <Button 
                    variant={isFollowing ? "primary" : "secondary"}
                    onClick={() => setIsFollowing(!isFollowing)}
                    className={isFollowing ? "unfollow-btn" : "follow-btn"}
                  >
                    {isFollowing ? "Following" : "Follow"}
                  </Button>
                  <Button 
                    variant="secondary"
                    className="message-btn"
                  >
                    Message
                  </Button>
                </div>
              </div>
              
              <div className="profile-stats">
                <div className="stat">
                  <span className="stat-number">{user.postsCount}</span>
                  <span className="stat-label">posts</span>
                </div>
                <div className="stat">
                  <span className="stat-number">{user.followersCount.toLocaleString()}</span>
                  <span className="stat-label">followers</span>
                </div>
                <div className="stat">
                  <span className="stat-number">{user.followingCount}</span>
                  <span className="stat-label">following</span>
                </div>
              </div>
              
              <div className="profile-bio-section">
                <p className="profile-fullname">{user.fullName}</p>
                <div className="profile-bio">
                  {user.bio.split('\n').map((line, index) => (
                    <p key={index}>{line}</p>
                  ))}
                </div>
                <a href={user.website} className="profile-website" target="_blank" rel="noopener noreferrer">
                  <img src="/images/icons/Export.svg" alt="Export" className="website-icon" />
                  {user.website}
                </a>
              </div>
            </div>
          </div>
          
          {/* Posts Grid */}
          <div className="posts-section">
            {loading ? (
              <div className="loading">Загрузка постов...</div>
            ) : (
              <div className="posts-grid">
                {posts.map((post, index) => (
                  <div key={`${post.id}-${index}`} className="post-item">
                    <img src={post.images?.[0] || '/images/posts/wood.png'} alt={`Post ${post.id}`} />
                    {/* Флаг Испании для последнего поста */}
                    {index === 5 && (
                      <div className="post-flag-icon">
                        🇪🇸
                      </div>
                    )}
                    {post.content && (
                      <div className="post-overlay">
                        <p>{post.content}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        
        {/* Footer */}
        <div className="profile-footer">
          <div className="footer-nav">
            <a href="/" className="footer-link">Home</a>
            <a href="/search" className="footer-link">Search</a>
            <a href="/interest" className="footer-link">Explore</a>
            <a href="/messages" className="footer-link">Messages</a>
            <a href="/notifications" className="footer-link">Notifications</a>
            <a href="/add-post" className="footer-link">Create</a>
          </div>
          <div className="footer-copyright">
            © 2024 ICHgram
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
