import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Avatar from '../Avatar/Avatar';
import { Post } from '../../types';
import './PostCard.css';

interface PostCardProps {
  post: Post;
  onLike?: (postId: string) => void;
  onComment?: (postId: string) => void;
  onShare?: (postId: string) => void;
  onBookmark?: (postId: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({
  post,
  onLike,
  onComment,
  onShare,
  onBookmark,
}) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likes?.length || 0);
  const [isBookmarked, setIsBookmarked] = useState(false);

  // Обновляем счетчик лайков при изменении поста
  useEffect(() => {
    setLikesCount(post.likes?.length || 0);
  }, [post.likes]);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount(prev => isLiked ? prev - 1 : prev + 1);
    onLike?.(post.id);
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    onBookmark?.(post.id);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) {
      return 'Just now';
    } else if (diffInMinutes < 60) {
      return `${diffInMinutes} min`;
    } else if (diffInMinutes < 1440) {
      const hours = Math.floor(diffInMinutes / 60);
      return `${hours}h`;
    } else if (diffInMinutes < 10080) {
      const days = Math.floor(diffInMinutes / 1440);
      return `${days}d`;
    } else {
      const weeks = Math.floor(diffInMinutes / 10080);
      return `${weeks} week`;
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return Math.floor(num / 1000000) + 'M';
    } else if (num >= 1000) {
      return Math.floor(num / 1000) + 'K';
    }
    return num.toLocaleString();
  };

  return (
    <div className="post-card">
      <div className="post-header">
        <div className="post-user">
          <Avatar
            src={post.author.avatar}
            username={post.author.username}
            size="small"
          />
          <div className="post-user-info">
            <Link to={`/profile/${post.author.id}`} className="post-username">
              {post.author.username}
            </Link>
            <span className="post-separator">•</span>
            <span className="post-time">{formatDate(post.createdAt)}</span>
          </div>
          <button className="follow-btn">Follow</button>
        </div>
      </div>

      <div className="post-image-container">
        <img
          src={post.images?.[0] || 'https://via.placeholder.com/400'}
          alt={post.content || 'Post image'}
          className="post-image"
        />
      </div>

      <div className="post-actions">
        <button
          className={`action-btn ${isLiked ? 'liked' : ''}`}
          onClick={handleLike}
          title={isLiked ? 'Unlike' : 'Like'}
        >
          <img 
            src="/images/icons/notification.svg" 
            alt="Like" 
            className="action-icon"
          />
        </button>
        <button
          className="action-btn"
          onClick={() => onComment?.(post.id)}
          title="Comment"
        >
          <img 
            src="/images/icons/Coments.svg" 
            alt="Comment" 
            className="action-icon"
          />
        </button>
      </div>

      <div className="post-likes">
        <span className="likes-count">{formatNumber(likesCount)} likes</span>
      </div>

      {post.content && (
        <div className="post-caption">
          <Link to={`/profile/${post.author.id}`} className="caption-username">
            {post.author.username}
          </Link>
          <span className="caption-text"> {post.content}</span>
        </div>
      )}

      <div className="post-comments-preview">
        <div className="comment-preview">
          <span className="comment-username">Sashaa</span>
          <span className="comment-text"> It's golden, Ponyboy!</span>
        </div>
        <div className="comment-preview">
          <span className="comment-username">heyyyyy</span>
          <span className="comment-text"> | M... more</span>
        </div>
        <Link to={`/post/${post.id}`} className="view-comments">
          View all comments (732)
        </Link>
      </div>
    </div>
  );
};

export default PostCard;
