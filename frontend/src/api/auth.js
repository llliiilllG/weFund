import api from './client.js';

export const loginRequest = (credentials) => api.post('/auth/login', credentials);
export const registerRequest = (payload) => api.post('/auth/register', payload);
export const fetchProfile = () => api.get('/users/profile');
