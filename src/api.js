import axios from 'axios';

// Create an axios instance
const api = axios.create({
  baseURL: 'http://localhost:5000', // your backend URL
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api; // ✅ default export so Login.jsx works
