import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/Button/Button';
import Card from '../../components/Card/Card';
import './Welcome.css';

const Welcome: React.FC = () => {
  return (
    <div className="welcome-container">
      <Card className="welcome-card" padding="large">
        <div className="welcome-content">
          <h1 className="welcome-title">Welcome to SnapVerse</h1>
          <p className="welcome-subtitle">Please log in to see posts from your friends</p>
          
          <div className="welcome-actions">
            <Link to="/login">
              <Button variant="primary" fullWidth>
                Log In
              </Button>
            </Link>
            
            <Link to="/signup">
              <Button variant="secondary" fullWidth>
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Welcome;
