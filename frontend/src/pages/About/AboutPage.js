import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { urlAbout } from '../../endpointsUrl';
import './AboutPage.css';
import { Button } from '@mui/material';

function AboutPage() {
  const { username, role } = useContext(AuthContext);
  const [aboutText, setAboutText] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleBack = () => {
    if (role === 'admin') {
      navigate('/adminSection');
    } else {
      navigate('/userSection');
    }
  };

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const response = await axios.get(urlAbout, {
          params: { username }
        });
        setAboutText(response.data);
      } catch (err) {
        setError("Access denied. Only registered users can access the About page.");
      }
    };

    if (username) fetchAbout();
  }, [username]);

  return (
    <div className="about-page">
      <div className="about-box">
        <div className="about-header">📘 About This App</div>
        <div className="about-content">
          {error ? (
            <p className="error">{error}</p>
          ) : (
            aboutText.split('\n').map((line, idx) => <p key={idx}>{line}</p>)
          )}
        </div>
        <Button variant="contained" color="primary" onClick={handleBack}>⬅ Back </Button>
      </div>
      <div className="about-footer">🔐 Powered by Casbin • Enlight IT</div>
    </div>
  );
}

export default AboutPage;
