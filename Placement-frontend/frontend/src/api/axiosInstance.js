import axios from 'axios';

const instance = axios.create({
  baseURL: '/', // we rely on CRA proxy to backend (http://localhost:8080)
  headers: { 'Content-Type': 'application/json' },
});

// attach token if present
instance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default instance;
