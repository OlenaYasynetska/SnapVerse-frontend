import React, { useState, useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../Avatar/Avatar';
import './Sidebar.css';

const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (showNotifications && notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (showSearch && searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearch(false);
      }
    };

    if (showNotifications || showSearch) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showNotifications, showSearch]);

  const navItems = [
    { path: '/', icon: 'home', label: 'Home', isSvg: true },
    { path: '/search', icon: 'lupa', label: 'Search', isSvg: true },
    { path: '/interest', icon: 'explore', label: 'Explore', isSvg: true },
    { path: '/messages', icon: 'message', label: 'Messages', isSvg: true },
    { path: '/notifications', icon: 'notification', label: 'Notifications', isSvg: true },
    { path: '/add-post', icon: 'plus', label: 'Create', isSvg: true },
    { path: '/profile', icon: 'Link', label: 'Profile', isSvg: true }
  ];

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <img 
            src="/images/logo/ICHGRA 5.svg" 
            alt="ICHGRAM" 
            style={{ width: '97px', height: '55px' }}
          />
        </div>
      </div>
      
      <nav className="nav-menu">
        {navItems.map((item) => (
          item.path === '/notifications' ? (
            <button
              key={item.path}
              className={`nav-item notifications-button ${showNotifications ? 'active' : ''}`}
              title={item.label}
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <span className="nav-icon">
                {item.isSvg ? (
                  <img 
                    src={showNotifications ? `/images/icons/notifications_fons.svg` : `/images/icons/${item.icon}.svg`}
                    alt={item.label}
                    style={{ width: '24px', height: '24px' }}
                  />
                ) : (
                  item.icon
                )}
              </span>
              <span className="nav-label">{item.label}</span>
              <span className="notification-badge">3</span>
            </button>
          ) : item.path === '/search' ? (
            <button
              key={item.path}
              className={`nav-item search-button ${showSearch ? 'active' : ''}`}
              title={item.label}
              onClick={() => setShowSearch(!showSearch)}
            >
              <span className="nav-icon">
                {item.isSvg ? (
                  <img 
                    src={`/images/icons/${item.icon}.svg`} 
                    alt={item.label}
                    style={{ width: '24px', height: '24px' }}
                  />
                ) : (
                  item.icon
                )}
              </span>
              <span className="nav-label">{item.label}</span>
            </button>
          ) : (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => 
                `nav-item ${isActive ? 'active' : ''}`
              }
              title={item.label}
            >
              <span className="nav-icon">
                {item.isSvg ? (
                  <img 
                    src={`/images/icons/${item.icon}.svg`} 
                    alt={item.label}
                    style={{ width: '24px', height: '24px' }}
                  />
                ) : (
                  item.icon
                )}
              </span>
              <span className="nav-label">{item.label}</span>
            </NavLink>
          )
        ))}
      </nav>

      {/* Notifications Popup */}
      {showNotifications && (
        <>
          <div className="notifications-overlay" onClick={() => setShowNotifications(false)} />
          <div className="notifications-popup" ref={notificationsRef}>
          <div className="notifications-header">
            <h3>Notifications</h3>
            <div className="new-badge">New</div>
          </div>
          <div className="notifications-list">
            <div className="notification-item">
              <div className="notification-avatar">
                <img src="/images/avatars/nikita.png" alt="sadieaa" />
              </div>
              <div className="notification-content">
                <p><strong>sadieaa</strong><br />liked your photo</p>
                <span className="notification-time">2 h ago</span>
              </div>
              <div className="notification-thumbnail">
                <img src="/images/posts/wood.png" alt="post" />
              </div>
            </div>
            
            <div className="notification-item">
              <div className="notification-avatar">
                <img src="/images/avatars/nikita.png" alt="sadieaa" />
              </div>
              <div className="notification-content">
                <p><strong>sadieaa</strong><br />commented your photo</p>
                <span className="notification-time">2 h ago</span>
              </div>
              <div className="notification-thumbnail">
                <img src="/images/posts/wood.png" alt="post" />
              </div>
            </div>
            
            <div className="notification-item">
              <div className="notification-avatar">
                <img src="/images/avatars/nikita.png" alt="sadieaa" />
              </div>
              <div className="notification-content">
                <p><strong>sadieaa</strong><br />started following</p>
                <span className="notification-time">2 h ago</span>
              </div>
              <div className="notification-thumbnail">
                <img src="/images/posts/wood.png" alt="post" />
              </div>
            </div>
          </div>
        </div>
        </>
      )}

      {/* Search Popup */}
      {showSearch && (
        <>
          <div className="search-overlay" onClick={() => setShowSearch(false)} />
          <div className="search-popup" ref={searchRef}>
            <div className="search-header">
              <h3>Search</h3>
            </div>
            <div className="search-content">
              <div className="search-input-container">
                <input 
                  type="text" 
                  placeholder="Search" 
                  className="search-input"
                />
                <button className="search-clear-button">
                  <img 
                    src="/images/icons/Button.svg" 
                    alt="Clear" 
                    style={{ width: '20px', height: '20px' }}
                  />
                </button>
              </div>
              <div className="search-section">
                <h4>Recent</h4>
                <div className="search-result">
                  <div className="search-result-avatar">
                    <img src="/images/avatars/sashaa.png" alt="sashaa" />
                  </div>
                  <div className="search-result-info">
                    <span className="search-result-username">sashaa</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* <div className="sidebar-footer">
        <div className="user-profile">
          <Avatar
            src={user?.avatar}
            username={user?.username}
            size="small"
          />
          <div className="user-info">
            <span className="username">{user?.username}</span>
            <span className="user-email">{user?.email}</span>
          </div>
        </div>
        
        <div className="sidebar-actions">
          <NavLink to="/settings" className="nav-item" title="Settings">
            <img 
              src="/images/icons/settings.svg" 
              alt="Settings" 
              className="nav-icon"
            />
            <span className="nav-label">Settings</span>
          </NavLink>
          
          <button className="nav-item logout-btn" onClick={handleLogout} title="Logout">
            <img 
              src="/images/icons/logout.svg" 
              alt="Logout" 
              className="nav-icon"
            />
            <span className="nav-label">Logout</span>
          </button>
        </div>
      </div> */}
    </div>
  );
};

export default Sidebar;