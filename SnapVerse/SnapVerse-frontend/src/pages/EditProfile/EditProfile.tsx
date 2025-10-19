import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import './EditProfile.css';

const EditProfile: React.FC = () => {
  const [formData, setFormData] = useState({
    username: 'ichschool',
    website: 'bit.ly/3rpilbh',
    about: '• Гарантия помощи с трудоустройством в ведущие IT-компании\n• Выпускники зарабатывают от 45к евро\nБЕСПЛАТНАЯ'
  });
  const [showModal, setShowModal] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    console.log('Saving profile:', formData);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <div className="edit-profile-layout">
      <Sidebar />
      
      <div className="edit-profile-content">
        <div className="edit-profile-container">
          <h1 className="edit-profile-title">Edit profile</h1>
          
          {/* Profile Picture Section */}
          <div className="profile-picture-section">
            <div className="avatar-container">
              <div className="profile-avatar">
                <span className="avatar-text">ICH</span>
              </div>
            </div>
            <div className="profile-info">
              <h2 className="profile-username">ichschool</h2>
              <p className="profile-description">
                • Гарантия помощи с трудоустройством в ведущие IT-компании
              </p>
            </div>
            <button className="new-photo-btn">New photo</button>
          </div>

          {/* Form Fields */}
          <div className="form-section">
            <div className="form-group">
              <label htmlFor="username" className="form-label">Username</label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="website" className="form-label">Website</label>
              <div className="website-input-container">
                <img src="/images/icons/Export.svg" alt="Link" className="website-icon" />
                <input
                  type="text"
                  id="website"
                  name="website"
                  value={formData.website}
                  onChange={handleInputChange}
                  className="form-input website-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="about" className="form-label">About</label>
              <div className="textarea-container">
                <textarea
                  id="about"
                  name="about"
                  value={formData.about}
                  onChange={handleInputChange}
                  className="form-textarea"
                  rows={4}
                  maxLength={150}
                />
                <div className="char-counter">
                  {formData.about.length} / 150
                </div>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <button className="save-btn" onClick={handleSave}>
            Save
          </button>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-image">
              <img src="/images/posts/Post_1.png" alt="Project" className="modal-main-image" />
              <div className="modal-overlay-text">
                <div className="overlay-text-main">Проект с участием выпускников IT Career Hub</div>
                <div className="overlay-text-sub">Будет представлен на <span className="highlight">Web Summit</span> 2024 в Лиссабоне!</div>
              </div>
              <div className="modal-celebration">
                
              </div>
            </div>
            <div className="modal-body">
              <div className="modal-header">
                <div className="modal-profile">
                  <div className="modal-avatar">
                    <img src="/images/icons/Link.svg" alt="avatar" />
                  </div>
                  <span className="modal-username">itcareerhub</span>
                </div>
                <button className="modal-close" onClick={closeModal}>⋯</button>
              </div>
              <div className="modal-description">
                <div className="modal-caption">
                  <img src="/images/icons/Link.svg" alt="avatar" className="caption-avatar" />
                  <span className="caption-text">itcareerhub Потрясающие новости пришли к нам из Черногории! Проект по поддержке бездомных животных TailBook, в разработке которого участвуют сразу 9 наших стажёров, будет представлен на Web Summit 2024 в Португалии 🔥</span>
                </div>
                <div className="modal-caption">
                  <span className="caption-text">Мы поздравляем наших студентов, приглашаем вас на Web Summit и предлагаем стать частью огромного сообщества крутых специалистов, помогающих развивать и очищать нашу планету.</span>
                </div>
                <div className="modal-caption">
                  <span className="caption-text">Занимайте место на бесплатной консультации по ссылке в шапке профиля, чтобы узнать подробности!</span>
                </div>
                <div className="modal-time">1 day</div>
              </div>
              <div className="modal-comments">
                <div className="comment">
                  <div className="comment-avatar">
                    <img src="/images/avatars/coach.png" alt="coach.tonia" />
                  </div>
                  <div className="comment-content">
                    <div className="comment-text">
                      <span className="comment-user">coach.tonia</span> 🤩 спасибо!!!! 💫
                    </div>
                    <div className="comment-meta">
                      <span className="comment-time">17 h.</span>
                      <span className="comment-likes-text">Likes: 1</span>
                    </div>
                  </div>
                  <div className="comment-like-btn">
                    <img src="/images/icons/red.svg" alt="like" className="comment-like-icon" />
                  </div>
                </div>
                <div className="comment">
                  <div className="comment-avatar">
                    <img src="/images/avatars/fsssociety.png" alt="fsssociety" />
                  </div>
                  <div className="comment-content">
                    <div className="comment-text">
                      <span className="comment-user">fsssociety</span> Bay, это очень классно на самом деле!
                    </div>
                    <div className="comment-meta">
                      <span className="comment-time">23 h.</span>
                      <span className="comment-likes-text">Likes: 3</span>
                    </div>
                  </div>
                  <div className="comment-like-btn">
                    <img src="/images/icons/whait.svg" alt="like" className="comment-like-icon" />
                  </div>
                </div>
              </div>
              <div className="modal-interactions">
                <div className="interaction-icons">
                  <img src="/images/icons/notification.svg" alt="like" className="interaction-icon" />
                  <img src="/images/icons/Coments.svg" alt="comment" className="interaction-icon" />
                </div>
                <div className="likes-count">25 likes</div>
                <div className="post-time">1 day</div>
              </div>
              <div className="modal-add-comment">
                <img src="/images/icons/smail.svg" alt="smile" className="emoji-icon" />
                <input type="text" placeholder="Add comment" className="comment-input" />
                <button className="send-btn">Send</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="edit-profile-footer">
        <div className="footer-nav">
          <a href="/" className="footer-link">Home</a>
          <a href="/search" className="footer-link">Search</a>
          <a href="/interest" className="footer-link">Explore</a>
          <a href="/messages" className="footer-link">Messages</a>
          <a href="/notifications" className="footer-link">Notifications</a>
          <a href="/create" className="footer-link">Create</a>
        </div>
        <div className="footer-copyright">
          © 2024 ICHgram
        </div>
      </div>
    </div>
  );
};

export default EditProfile;

