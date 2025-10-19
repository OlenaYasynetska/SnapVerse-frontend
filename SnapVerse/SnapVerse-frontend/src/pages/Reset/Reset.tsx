import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { authService } from '../../services/authService';
import Button from '../../components/Button/Button';
import Input from '../../components/Input/Input';
import './Reset.css';

const Reset: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setIsLoading(true);

    try {
      const response = await authService.forgotPassword(email);
      if (response.status === 'success') {
        setMessage('Ссылка для сброса пароля отправлена на ваш email');
      } else {
        setError(response.message || 'Ошибка отправки email');
      }
    } catch (err: any) {
      setError(err.message || 'Ошибка отправки email');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="reset-container">
      {/* Logo */}
      <div className="reset-logo">
        <img 
          src="/images/logo/ICHGRA 5.svg" 
          alt="ICHGRAM" 
          style={{ width: '97px', height: '55px' }}
        />
      </div>

      {/* Main Card */}
      <div className="reset-card">
        <div className="reset-header">
          <div className="reset-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
          </div>
          <h1>Trouble logging in?</h1>
          <p>Enter your email, phone, or username and we'll send you a link to get back into your account.</p>
        </div>

        {error && (
          <div className="reset-error">
            {error}
          </div>
        )}

        {message && (
          <div className="reset-message">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="reset-form">
          <Input
            type="text"
            name="email"
            placeholder="Email or Username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Button
            type="submit"
            variant="primary"
            fullWidth
            loading={isLoading}
            disabled={isLoading}
          >
            Reset your password
          </Button>
        </form>

        <div className="reset-divider">
          <span>OR</span>
        </div>

        <div className="reset-footer">
          <Link to="/signup" className="reset-link create-account">
            Create new account
          </Link>
          
          <div className="reset-back">
            <Link to="/login" className="reset-link back-link">
              Back to login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reset;

