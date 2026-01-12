const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    campaign: { type: mongoose.Schema.Types.ObjectId, ref: 'Campaign', required: true },
    amount: { type: Number, required: true },
    message: { type: String },
    paymentMethod: { type: String, enum: ['card', 'esewa', 'khalti'], default: 'card' },
    paymentStatus: { type: String, enum: ['pending', 'confirmed', 'rejected'], default: 'confirmed' },
    donatedAt: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('Donation', donationSchema);
