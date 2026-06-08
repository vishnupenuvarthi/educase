import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import './Welcome.css';

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container welcome-page fade-in">
      <div className="welcome-content">
        <h1>Welcome to PopX</h1>
        <p className="subtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        
        <div className="welcome-actions">
          <Button fullWidth variant="primary" onClick={() => navigate('/register')}>
            Create Account
          </Button>
          <Button fullWidth variant="secondary" onClick={() => navigate('/login')}>
            Already Registered? Login
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
