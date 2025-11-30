import axios from 'axios';

const base = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: base,
  withCredentials: true, // important to send/receive httpOnly cookie
});

export default api;
