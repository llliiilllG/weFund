import api from './client.js';

export const fetchAdminUsers = () => api.get('/admin/users');
export const fetchAdminCampaigns = () => api.get('/admin/campaigns');
export const adminDeleteUser = (userId) => api.delete(`/admin/user/${userId}`);
export const adminDeleteCampaign = (campaignId) => api.delete(`/admin/campaign/${campaignId}`);
export const adminDeleteComment = (commentId) => api.delete(`/admin/comment/${commentId}`);
