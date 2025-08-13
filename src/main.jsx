import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css';
import { GoogleOAuthProvider } from '@react-oauth/google';

ReactDOM.createRoot(document.getElementById('root')).render(
  <GoogleOAuthProvider clientId="349092490389-s1io2l1u9m3j4l9697r0p83e3jrqc29p.apps.googleusercontent.com">
    <App />
  </GoogleOAuthProvider>
);
