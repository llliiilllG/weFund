import api from './client.js';

export const fetchCampaigns = (params = {}) => api.get('/campaigns', { params });
export const fetchCampaign = (id) => api.get(`/campaigns/${id}`);
export const createCampaign = (payload) => api.post('/campaigns', payload);
export const updateCampaign = (id, payload) => api.put(`/campaigns/${id}`, payload);
export const archiveCampaign = (id) => api.delete(`/campaigns/${id}`);
