import React from 'react';
import './Avatar.css';

interface AvatarProps {
  src?: string;
  alt?: string;
  size?: 'small' | 'medium' | 'large' | 'xlarge';
  username?: string;
  isVerified?: boolean;
  className?: string;
  onClick?: () => void;
}

const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = 'Avatar',
  size = 'medium',
  username,
  isVerified = false,
  className = '',
  onClick,
}) => {
  const getInitials = (username?: string) => {
    if (!username) return '?';
    return username
      .split(' ')
      .map(name => name.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const avatarClasses = [
    'avatar',
    `avatar-${size}`,
    onClick ? 'avatar-clickable' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={avatarClasses} onClick={onClick}>
      <div className="avatar-border">
        {src ? (
          <img
            src={src}
            alt={alt}
            className="avatar-image"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const parent = target.parentElement;
              if (parent) {
                parent.classList.add('avatar-fallback');
              }
            }}
          />
        ) : (
          <div className="avatar-fallback">
            {getInitials(username)}
          </div>
        )}
      </div>
      {isVerified && (
        <div className="avatar-verified">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <path
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </div>
  );
};

export default Avatar;
