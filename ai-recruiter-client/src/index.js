import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { GoogleOAuthProvider } from '@react-oauth/google';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <GoogleOAuthProvider clientId="1083444506697-21r7kunn8eunv9vug9ddgifhr5qsufae.apps.googleusercontent.com">
    <App />
  </GoogleOAuthProvider>
);
