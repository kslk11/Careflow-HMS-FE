import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:4000' });

api.interceptors.request.use(config => {
  const token = localStorage.getItem('careflow_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const AUTH_ENDPOINTS = ['/api/auth/login', '/api/auth/signup'];

api.interceptors.response.use(
  res => res,
  err => {
    const isAuthEndpoint = AUTH_ENDPOINTS.some(url => err.config?.url?.includes(url));
    if (err.response?.status === 401 && !isAuthEndpoint) {
      localStorage.removeItem('careflow_token');
      localStorage.removeItem('careflow_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export default api;
