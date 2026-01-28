import React, { useState } from 'react';
import './UserProfile.css';

function UserProfile({ name, age, email, verified }) {
  const [userAge, setUserAge] = useState(age || 0);
  const [isVerified, setIsVerified] = useState(verified || false);

  const handleAgeChange = (e) => {
    setUserAge(parseInt(e.target.value) || 0);
  };

  const toggleVerification = () => {
    setIsVerified(!isVerified);
  };

  return (
    <div className="user-profile">
      <h2>👤 User Profile</h2>
      <div className="profile-info">
        <div className="info-row">
          <label>Name:</label>
          <span className="info-value">{name || 'Unknown'}</span>
        </div>
        <div className="info-row">
          <label>Age:</label>
          <span className="info-value">{userAge}</span>
          <input
            type="number"
            placeholder="Enter age"
            onChange={handleAgeChange}
            className="age-input"
          />
        </div>
        <div className="info-row">
          <label>Email:</label>
          <span className="info-value">{email}</span>
        </div>
        <div className="info-row">
          <label>Verified:</label>
          <span className={`status ${isVerified ? 'verified' : 'unverified'}`}>
            {isVerified ? '✓ Verified' : '✗ Not Verified'}
          </span>
          <button onClick={toggleVerification} className="verify-btn">
            Toggle Verification
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
