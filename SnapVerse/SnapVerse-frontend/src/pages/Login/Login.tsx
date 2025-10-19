import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/Button/Button';
import Input from '../../components/Input/Input';
import Card from '../../components/Card/Card';
import './Login.css';

const Login: React.FC = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(formData);
      navigate('/main');
    } catch (err: any) {
      setError(err.message || 'Ошибка входа в систему');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Mobile Phone Mockups Container */}
        <div className="phones-container">
          <div className="phone-mockup phone-back">
            <div className="phone-frame">
              <img src="/images/phones/background_login.png" alt="Phone Back" className="phone-image" />
            </div>
          </div>
          
          <div className="phone-mockup phone-front">
            <div className="phone-frame">
              <img src="/images/phones/login.png" alt="Phone Front" className="phone-image" />
            </div>
          </div>
        </div>

        {/* Login Form Container */}
        <div className="form-container">
          <div className="login-form-wrapper">
            <div className="login-card">
              <div className="login-header">
                <h1 className="logo-text">ICHGRAM</h1>
              </div>

              {error && (
                <div className="login-error">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="login-form">
                <div className="input-wrapper">
                  <Input
                    type="text"
                    name="email"
                    placeholder="Username or email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="input-wrapper">
                  <Input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  fullWidth
                  loading={isLoading}
                  disabled={isLoading}
                >
                  Log In
                </Button>
              </form>

              <div className="login-separator">
                <div className="separator-line"></div>
                <span className="separator-text">OR</span>
                <div className="separator-line"></div>
              </div>

              <div className="login-footer">
                <Link to="/reset" className="login-link">
                  Forgot password?
                </Link>
                <div className="signup-text">
                  Don't have an account? <Link to="/signup" className="signup-link">Sign up</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;