import React, { useState } from 'react';
import axios from 'axios';
import { urlAbacTest } from '../../endpointsUrl';

function AbacTestPage() {
  const [username, setUsername] = useState('');
  const [response, setResponse] = useState(null);

  const handleAbacTest = async () => {
    if (!username) {
      alert('Please fill in the username field.');
      return;
    }

    try {
      const res = await axios.get(urlAbacTest, {
        params: { username }
      });
      setResponse(res.data);
    } catch (err) {
      setResponse(err.response?.data || 'Error');
    }
  };

  const renderResponse = () => {
    if (!response) return null;

    if (response === 'Error') {
      return <div style={{ color: 'red', textAlign: 'center' }}>An error occurred. Please try again.</div>;
    }

    const formattedResponse = response.split('\n').map((line, index) => (
      <p key={index}>{line}</p>
    ));

    return (
      <div style={{ marginTop: '1em', textAlign: 'center', color: 'green' }}>
        {formattedResponse}
      </div>
    );
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#f4f4f9',
      }}
    >
      <div
        style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
          width: '300px',
          textAlign: 'center',
        }}
      >
        <h2>ABAC Access Test</h2>
        <p>Enter a username and test access:</p>

        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            width: '100%',
            padding: '10px',
            marginBottom: '1em',
            borderRadius: '4px',
            border: '1px solid #ccc',
            boxSizing: 'border-box',
          }}
        />
        <button
          onClick={handleAbacTest}
          style={{
            width: '100%',
            padding: '10px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            boxSizing: 'border-box',
          }}
        >
          Test Access
        </button>

        {renderResponse()}
      </div>
    </div>
  );
}

export default AbacTestPage;
