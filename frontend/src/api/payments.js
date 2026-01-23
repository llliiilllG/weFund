import api from './client.js';

export const createPaymentIntent = ({ amount, currency = 'usd', campaignId }) =>
  api.post('/payment/intent', { amount, currency, campaignId });
