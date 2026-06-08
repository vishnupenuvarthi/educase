import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import './Settings.css';

const Settings = () => {
  const location = useLocation();
  const state = location.state || null;
  
  const defaultName = state?.name || (state ? 'User' : 'Marry Doe');
  const defaultEmail = state?.email || 'Marry@Gmail.Com';
  const defaultAvatar = state ? '' : '/Ellipse 114.png';

  const [avatar, setAvatar] = useState(defaultAvatar);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="page-container settings-page fade-in">
      <h2 className="settings-header">Account Settings</h2>
      
      <div className="profile-card">
        <div className="profile-avatar-container">
          {avatar ? (
            <img src={avatar} alt={defaultName} className="profile-avatar" />
          ) : (
            <div className="profile-avatar placeholder-avatar"></div>
          )}
          <label className="verified-badge" htmlFor="avatar-upload" style={{ cursor: 'pointer' }}>
            <img src="/Group 1585.svg" alt="Upload" />
            <input 
              id="avatar-upload" 
              type="file" 
              accept="image/*" 
              onChange={handleImageUpload} 
              style={{ display: 'none' }} 
            />
          </label>
        </div>
        <div className="profile-info">
          <h3 className="profile-name">{defaultName}</h3>
          <p className="profile-email">{defaultEmail}</p>
        </div>
      </div>
      
      <p className="profile-bio">
        Lorem Ipsum Dolor Sit Amet, Consectetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam Voluptua.
      </p>
      
      <div className="settings-divider"></div>
      <div className="settings-footer-divider"></div>
    </div>
  );
};

export default Settings;
