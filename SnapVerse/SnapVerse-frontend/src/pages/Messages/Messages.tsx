import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import './Messages.css';

const Messages: React.FC = () => {
  const [selectedChat, setSelectedChat] = useState('nikiita');

  const chats = [
    {
      id: 'nikiita',
      username: 'nikiita',
      lastMessage: 'nikiita sent a message.',
      time: '2 wek',
      avatar: '/images/avatars/nikita.png'
    },
    {
      id: 'sashaa',
      username: 'sashaa',
      lastMessage: 'sashaa sent a message.',
      time: '2 wek',
      avatar: '/images/avatars/sashaa.png'
    }
  ];

  const messages = [
    {
      id: 1,
      sender: 'nikiita',
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      isOwn: false,
      timestamp: '2024-06-26T20:49:00Z'
    },
    {
      id: 2,
      sender: 'current-user',
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      isOwn: true,
      timestamp: '2024-06-26T20:50:00Z'
    }
  ];

  const selectedChatData = chats.find(chat => chat.id === selectedChat);

  return (
    <div className="messages-layout">
      <Sidebar />
      
      {/* Contacts Sidebar */}
      <div className="contacts-sidebar">
        <div className="contacts-header">
          <h3>itcareerhub</h3>
        </div>
        <div className="chat-list">
          {chats.map((chat) => (
            <div 
              key={chat.id}
              className={`chat-item ${selectedChat === chat.id ? 'active' : ''}`}
              onClick={() => setSelectedChat(chat.id)}
            >
              <div className="avatar">
                <img src={chat.avatar} alt={chat.username} />
              </div>
              <div className="chat-info">
                <div className="user-name">{chat.username}</div>
                <div className="last-message">{chat.lastMessage}</div>
              </div>
              <div className="chat-time">{chat.time}</div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Chat Area */}
      <div className="chat-area">
        <div className="chat-header">
          <div className="chat-user-info">
            <div className="user-avatar">
              <img src={selectedChatData?.avatar} alt={selectedChatData?.username} />
            </div>
            <span className="user-name">{selectedChatData?.username}</span>
          </div>
        </div>

        <div className="chat-profile-card">
          <img src={selectedChatData?.avatar} alt={selectedChatData?.username} className="profile-avatar" />
          <div className="profile-info">
            <h3 className="profile-name">{selectedChatData?.username}</h3>
            <p className="profile-subtitle">{selectedChatData?.username} · ICHgram</p>
            <button className="profile-button">View profile</button>
          </div>
        </div>

        <div className="chat-timestamp">
          Jun 26, 2024, 08:49 PM.
        </div>

        <div className="chat-messages">
          {messages.map((message) => (
            <div key={message.id} className={`message ${message.isOwn ? 'own' : 'other'}`}>
              <img 
                src={message.isOwn ? '/images/icons/Link.svg' : selectedChatData?.avatar} 
                alt={message.sender}
                className="message-avatar"
              />
              <div className="message-content">
                {message.content}
              </div>
            </div>
          ))}
        </div>

        <div className="message-input-container">
          <input 
            type="text" 
            placeholder="Write message"
            className="message-input-field"
          />
        </div>

        <div className="chat-footer">
          <div className="footer-links">
            <a href="/">Home</a>
            <a href="/search">Search</a>
            <a href="/interest">Explore</a>
            <a href="/messages">Messages</a>
            <a href="/notifications">Notifications</a>
            <a href="/add-post">Create</a>
          </div>
          <div className="footer-copyright">
            © 2024 ICHgram
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;
