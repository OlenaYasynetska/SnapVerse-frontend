import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar/Sidebar';
import './EditPost.css';

const EditPost: React.FC = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const handleMenuToggle = () => {
    setShowMenu(!showMenu);
  };

  const handleMenuAction = (action: string) => {
    console.log('Menu action:', action);
    setShowMenu(false);
    
    switch (action) {
      case 'delete':
        // Логика удаления поста
        navigate('/profile');
        break;
      case 'edit':
        // Логика редактирования поста
        break;
      case 'goto':
        // Переход к посту
        break;
      case 'copy':
        // Копирование ссылки
        break;
      case 'cancel':
        setShowMenu(false);
        break;
    }
  };

  return (
    <div className="edit-post-layout">
      <Sidebar />
      
      <div className="edit-post-content">
        {/* Post Header */}
        <div className="post-header">
          <div className="post-profile">
            <img src="/images/logo/ICH.png" alt="itcareerhub" className="post-avatar" />
            <span className="post-username">Itcareerhub</span>
          </div>
          <button className="follow-btn">Подписаться</button>
          <button className="menu-btn" onClick={handleMenuToggle}>
            ⋯
          </button>
        </div>

        {/* Post Image */}
        <div className="post-image-container">
          <img src="/images/posts/Post_1.png" alt="Post" className="post-image" />
          <div className="post-overlay">
            <div className="overlay-text">
              <div className="overlay-main">Проект с участ</div>
              <div className="overlay-line">выпускников IT Career Hub</div>
              <div className="overlay-line">Будет представлен на Web Summit</div>
              <div className="overlay-line">2024 в Лиссабоне!</div>
            </div>
          </div>
        </div>

        {/* Post Content */}
        <div className="post-content">
          <div className="post-description">
            <span className="post-author">itcareerhub</span> Потрясающие новости пришли к нам из Черногории! Проект по поддержке бездомных животных TailBook, в разработке которого участвуют сразу 9 наших стажёров, будет представлен на Web Summit 2024 в Португалии. Мы поздравляем наших студентов, приглашаем вас на Web Summit и предлагаем стать частью огромного сообщества крутых специалистов, помогающих развивать и очищать нашу планету.
          </div>
          
          <div className="post-comments">
            <div className="comment-item">
              <span className="comment-user">@tailbook.me</span>
              <span className="reply-link">Ответить</span>
            </div>
          </div>

          <div className="post-actions">
            <div className="action-icons">
              <img src="/images/icons/heart.svg" alt="like" className="action-icon" />
              <img src="/images/icons/Coments.svg" alt="comment" className="action-icon" />
              <img src="/images/icons/Link.svg" alt="share" className="action-icon" />
              <img src="/images/icons/bookmark.svg" alt="bookmark" className="action-icon bookmark-icon" />
            </div>
            <div className="likes-count">25 отметок "Нравится"</div>
            <div className="post-time">День назад</div>
            <div className="add-comment">Добавьте комментарий.</div>
          </div>
        </div>

        {/* Related Posts */}
        <div className="related-posts">
          <div className="related-post">
            <img src="/images/posts/Post_4.png" alt="Related" className="related-image" />
            <div className="related-text">Какие бонусы получают наши студенты?</div>
          </div>
          <div className="related-post">
            <img src="/images/posts/Post_5.png" alt="Related" className="related-image" />
            <div className="related-text">Хотите в IT, но думаете, что это скучно и сложно? Станьте Data Analyst за 10 месяцев и скука вам не грозит!</div>
          </div>
          <div className="related-post">
            <img src="/images/posts/Post_6.png" alt="Related" className="related-image" />
            <div className="related-text">Студентка с тремя детьми и большой мечтой</div>
          </div>
        </div>
      </div>

      {/* Context Menu */}
      {showMenu && (
        <div className="context-menu-overlay" onClick={() => setShowMenu(false)}>
          <div className="context-menu" onClick={(e) => e.stopPropagation()}>
            <button className="menu-item delete" onClick={() => handleMenuAction('delete')}>
              Delete
            </button>
            <button className="menu-item" onClick={() => handleMenuAction('edit')}>
              Edit
            </button>
            <button className="menu-item" onClick={() => handleMenuAction('goto')}>
              Go to post
            </button>
            <button className="menu-item" onClick={() => handleMenuAction('copy')}>
              Copy link
            </button>
            <button className="menu-item" onClick={() => handleMenuAction('cancel')}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="edit-post-footer">
        <div className="footer-nav">
          <a href="/" className="footer-link">Home</a>
          <a href="/search" className="footer-link">Search</a>
          <a href="/interest" className="footer-link">Explore</a>
          <a href="/messages" className="footer-link">Messages</a>
          <a href="/notifications" className="footer-link">Notifications</a>
          <a href="/create" className="footer-link">Create</a>
        </div>
        <div className="footer-copyright">
          ©2024 ICHgram
        </div>
      </div>
    </div>
  );
};

export default EditPost;