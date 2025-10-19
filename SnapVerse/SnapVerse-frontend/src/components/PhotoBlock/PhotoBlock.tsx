import React from 'react';
import { Post } from '../../types';
import './PhotoBlock.css';

interface PhotoBlockProps {
  post: Post;
  onClick?: (post: Post) => void;
  size?: 'small' | 'large';
}

const PhotoBlock: React.FC<PhotoBlockProps> = ({ post, onClick, size = 'small' }) => {
  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return Math.floor(num / 1000000) + 'M';
    } else if (num >= 1000) {
      return Math.floor(num / 1000) + 'K';
    }
    return num.toLocaleString();
  };

  const handleClick = () => {
    onClick?.(post);
  };

  return (
    <div className={`photo-block ${size}`} onClick={handleClick}>
      <div className="photo-container">
        <img
          src={post.images?.[0] || '/images/posts/wood.png'}
          alt={post.content || 'Post image'}
          className="photo-image"
        />
        <div className="photo-overlay">
          <div className="photo-stats">
            <div className="stat-item">
              <img src="/images/icons/heart.svg" alt="Likes" className="stat-icon" />
              <span className="stat-count">{formatNumber(post.likes?.length || 0)}</span>
            </div>
            <div className="stat-item">
              <img src="/images/icons/Coments.svg" alt="Comments" className="stat-icon" />
              <span className="stat-count">{formatNumber(post.comments?.length || 0)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoBlock;
