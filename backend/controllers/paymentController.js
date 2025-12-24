// controllers/paymentController.js
const Razorpay = require('razorpay');

// Lazily create Razorpay client to avoid crashing when keys are missing in dev.
const createOrder = async (req, res) => {
    const { amount, currency = "INR" } = req.body;
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
        return res.status(500).json({ message: 'Razorpay keys not configured' });
    }

    const razorpay = new Razorpay({
        key_id: keyId,
        key_secret: keySecret
    });

    const options = {
        amount: amount * 100, // convert to paisa
        currency,
        receipt: `receipt_order_${Date.now()}`
    };

    try {
        const order = await razorpay.orders.create(options);
        res.json(order);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to create Razorpay order' });
    }
};

module.exports = { createOrder };
