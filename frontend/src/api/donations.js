import api from './client.js';

export const donateToCampaign = (campaignId, amount, extras = {}) =>
  api.post(`/donations/${campaignId}`, { amount, ...extras });
export const fetchDonationStats = (campaignId) => api.get(`/donations/stats/${campaignId}`);
export const fetchMyDonations = () => api.get('/users/profile');
