import api from './client.js';

export const fetchNotifications = () => api.get('/notifications');
export const markNotificationRead = (notificationId) =>
  api.patch(`/notifications/${notificationId}/read`);
export const markAllNotificationsRead = () => api.patch('/notifications/read-all');
