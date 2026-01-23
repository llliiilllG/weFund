// routes/paymentRoutes.js
const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const { createPaymentIntent } = require('../controllers/paymentController');

router.post('/intent', protect, createPaymentIntent);

module.exports = router;
