import api from './client.js';

export const fetchAdminUsers = () => api.get('/admin/users');
export const fetchAdminCampaigns = () => api.get('/admin/campaigns');
export const adminDeleteUser = (userId) => api.delete(`/admin/user/${userId}`);
export const adminDeleteCampaign = (campaignId) => api.delete(`/admin/campaign/${campaignId}`);
export const adminDeleteComment = (commentId) => api.delete(`/admin/comment/${commentId}`);
export const fetchPendingDonations = () => api.get('/admin/donations/pending');
export const updateDonationStatus = (donationId, status) =>
  api.patch(`/admin/donations/${donationId}/status`, { status });
