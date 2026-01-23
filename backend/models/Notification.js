const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: { type: String, enum: ['donation', 'campaign', 'system'], default: 'system' },
    status: { type: String, enum: ['unread', 'read'], default: 'unread' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Notification', notificationSchema);
