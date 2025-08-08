// src/App.js
import React from 'react';
import { GoogleLogin } from '@react-oauth/google';
import axios from 'axios';

function App() {
  const handleLoginSuccess = async (credentialResponse) => {
    try {
      const response = await axios.post('http://localhost:5000/api/candidate/google-login', {
        token: credentialResponse.credential,
      });

      console.log('Login Success:', response.data);
      localStorage.setItem('token', response.data.token); // Save JWT if needed
    } catch (error) {
      console.error('Login Failed:', error.response?.data || error.message);
    }
  };

  const handleLoginError = () => {
    console.error('Login Failed');
  };

  return (
    <div className="App">
      <h2>Google Sign In</h2>
      <GoogleLogin onSuccess={handleLoginSuccess} onError={handleLoginError} />
    </div>
  );
}

export default App;
