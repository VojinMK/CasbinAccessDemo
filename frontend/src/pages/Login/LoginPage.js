import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import '../User/UserPage.css';

function LoginPage() {
  const [username, setUsername] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!username) {
      alert('You must fill all fields.');
      return;
    }
    const role = await login(username);

    if (!role) {
      alert('Unregistered user! Please contact admin@enlight.rs.');
      return;
    }

    if (role === 'admin') {
      navigate('/adminSection');
    } else if (role === 'user') {
      navigate('/userSection');
    } else if (role === 'none') {
      navigate('/noneSection');
    } else {
      alert(`Unknown role: ${role}`);
    }
  };

  return (
    <div className="modal">
      <div className="update-form">
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter your username"
        />
        <button onClick={handleLogin} className="update-button">Login</button>
      </div>
    </div>
  );
}

export default LoginPage;
