import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar/Sidebar';
import Button from '../../components/Button/Button';
import { postService } from '../../services/postService';
import './AddPost.css';

const AddPost: React.FC = () => {
  const navigate = useNavigate();
  const [content, setContent] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  // Обработка загрузки файлов
  const handleFileUpload = (files: FileList | null) => {
    if (!files) return;

    const fileArray = Array.from(files);
    const imageFiles = fileArray.filter(file => file.type.startsWith('image/'));

    if (imageFiles.length === 0) {
      alert('Пожалуйста, выберите только изображения');
      return;
    }

    // Конвертируем изображения в Base64
    imageFiles.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const base64 = e.target?.result as string;
        setImages(prev => [...prev, base64]);
      };
      reader.readAsDataURL(file);
    });
  };

  // Обработка drag and drop
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files);
    }
  };

  // Обработка клика по области загрузки
  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFileUpload(e.target.files);
  };

  // Удаление изображения
  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  // Создание поста
  const handleSubmit = async () => {
    if (!content.trim() && images.length === 0) {
      alert('Добавьте текст или изображение');
      return;
    }

    setLoading(true);
    try {
      await postService.createPost({
        content: content.trim(),
        images,
        location: location.trim()
      });
      
      navigate('/');
    } catch (error) {
      console.error('Ошибка создания поста:', error);
      alert('Ошибка создания поста');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-post-layout">
      <Sidebar />
      <div className="add-post-content">
        <div className="add-post-container">
          <div className="add-post-header">
            <h1>Создать новый пост</h1>
            <Button 
              variant="primary" 
              onClick={handleSubmit}
              disabled={loading}
              className="share-btn"
            >
              {loading ? 'Публикация...' : 'Поделиться'}
            </Button>
          </div>

          <div className="add-post-form">
            <div className="upload-section">
              <div 
                className={`upload-area ${dragActive ? 'drag-active' : ''}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => document.getElementById('file-input')?.click()}
              >
                <input
                  id="file-input"
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileInput}
                  style={{ display: 'none' }}
                />
                
                {images.length === 0 ? (
                  <div className="upload-placeholder">
                    <div className="upload-icon">
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <polyline points="14,2 14,8 20,8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <line x1="16" y1="13" x2="8" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <line x1="16" y1="17" x2="8" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <polyline points="10,9 9,9 8,9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <p>Перетащите изображения сюда или нажмите для выбора</p>
                    <span>Поддерживаются форматы: JPG, PNG, GIF</span>
                  </div>
                ) : (
                  <div className="image-preview">
                    {images.map((image, index) => (
                      <div key={index} className="preview-item">
                        <img src={image} alt={`Preview ${index + 1}`} />
                        <button 
                          type="button"
                          className="remove-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeImage(index);
                          }}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="form-section">
              <div className="form-group">
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Напишите что-нибудь..."
                  className="content-input"
                  rows={8}
                />
              </div>

              <div className="form-group">
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Добавить местоположение (необязательно)"
                  className="location-input"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddPost;