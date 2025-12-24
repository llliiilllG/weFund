// config/db.js
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/wefund_local';
        if (!process.env.MONGO_URI) {
            console.warn('MONGO_URI not set, defaulting to local mongodb://127.0.0.1:27017/wefund_local');
        }
        await mongoose.connect(uri);
        console.log('MongoDB Connected');
    } catch (error) {
        console.error('MongoDB connection error:', error);
        process.exit(1);
    }
};

module.exports = connectDB;
