import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './UserPage.css';

function UserPage() {
  const { role, username } = useContext(AuthContext);
  const navigate = useNavigate();

  const [currentTime, setCurrentTime] = useState(new Date());
  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [email, setEmail] = useState(`${username}@enlight.it`);
  const [phone, setPhone] = useState('0642563512');
  const [updated, setUpdated] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const handleUpdate = () => {


    setUpdated(true);


    setShowUpdateForm(false);
  };

  const handleCloseModal = () => {
    setUpdated(false);
  };

  return (
    <div className="user-page">
      <h2>Welcome, {username}! (Role: {role})</h2>
      <p>Current time: {currentTime.toLocaleTimeString()}</p>

      <div className="button-group">
        <button onClick={() => navigate('/profile')}>View Profile</button>
        <button onClick={() => setShowUpdateForm(true)}>Update Profile</button>
        <button onClick={() => navigate('/noneSection')}>About</button>
      </div>

      <div>
        <button className="back-button" onClick={() => navigate('/')}>
          ⬅ Logout
        </button>
      </div>

      {showUpdateForm && (
        <div className="modal">
          <div className="update-form">
            <h3>Update your profile</h3>
            <input className='update-form input'
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input className='update-form input'
              type="tel"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <button onClick={() => setShowUpdateForm(false)} className="update-button">Close</button>
            <button onClick={handleUpdate} className="update-button">Submit</button>
          </div>
        </div>
      )}

      {updated && (
        <div className="modal">
          <div className="modal-content">
            <h4>✅ PROFILE UPDATED!</h4>
            <p>Your profile has been successfully updated.</p>
            <button onClick={handleCloseModal} className="close-modal-button">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserPage;
