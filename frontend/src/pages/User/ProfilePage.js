import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './UserPage.css';
import { urlProfile, urlEditProfile } from '../../endpointsUrl';
import {
  TextField,
  Button
} from '@mui/material';

function ProfilePage() {
  const { username, role } = useContext(AuthContext);
  const [profileText, setProfileText] = useState('');
  const [error, setError] = useState(null);

  // Fiksni email i telefon za sve korisnike
  const [email, setEmail] = useState(`${username}@enlight.it`);
  const [phone, setPhone] = useState('0642536125');

  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [updated, setUpdated] = useState(false);

  const navigate = useNavigate();

  const handleBack = () => {
    if (role === 'admin') {
      navigate('/adminSection');
    } else {
      navigate('/userSection');
    }
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(urlProfile, {
          params: { username }
        });

        setProfileText(response.data);
      } catch (err) {
        setError('Access denied. You do not have a profile.');
      }
    };

    if (username) {
      fetchProfile();
    }
  }, [username]);

  const handleUpdate = async () => {
    try {
      await axios.put(urlEditProfile, null, {
        params: {
          Name: username,
          Email: email,
          PhoneNumber: phone
        }
      });


      setUpdated(true);
      setShowUpdateForm(false);
    } catch (err) {
      console.error('Update failed:', err);
    }
  };

  const handleCloseModal = () => {
    setUpdated(false);
  };

  return (
    <div className="profile-page-wrapper">
      <div className="casbin-border-top">✦ CASBIN ✦ | Access System | ✦ IT ✦</div>

      <div className="profile-window">
        <div className="profile-header">
          <h2>🔐 User Profile</h2>
        </div>

        <div className="profile-content">
          {error ? (
            <p className="error">{error}</p>
          ) : (
            <div>
              {profileText.split('\n').map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px', marginTop: '1.5rem' }}>
          <Button variant="contained" color="primary" onClick={handleBack}>⬅ Back</Button>

          {role === 'admin' && (
            <Button variant="contained" onClick={() => setShowUpdateForm(true)}>✏️ Update Profile</Button>
          )}
        </div>




      </div>
      {showUpdateForm && (
        <div className="modal">
          <div className="modal-content">
            <h4 >Update Profile</h4>

            <TextField
              label="Email"
              fullWidth
              margin="normal"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <TextField
              label="Phone Number"
              fullWidth
              margin="normal"
              value={phone}
              onChange={e => setPhone(e.target.value)}
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px', marginTop: '1.5rem' }}>
              <Button variant="contained" color="primary" onClick={handleUpdate}>Submit</Button>
              <Button variant="contained" onClick={() => setShowUpdateForm(false)}>Cancel</Button>
            </div>
          </div>
        </div>
      )}


      {updated && (
        <div className="modal">
          <div className="modal-content">
            <h4>✅ PROFILE UPDATED!</h4>
            <p>Your profile has been successfully updated.</p>
            <button onClick={handleCloseModal} className="close-modal-button">Close</button>
          </div>
        </div>
      )}

      <div className="casbin-border-bottom">✦ Empowered by CASBIN.NET ✦</div>
    </div>
  );
}

export default ProfilePage;
