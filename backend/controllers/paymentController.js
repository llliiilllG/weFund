const Stripe = require('stripe');

const createPaymentIntent = async (req, res) => {
    const { amount, currency = 'usd', campaignId } = req.body;
    const stripeKey = process.env.STRIPE_SECRET_KEY;

    if (!stripeKey) {
        return res.status(500).json({ message: 'Stripe secret key not configured' });
    }

    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount <= 0) {
        return res.status(400).json({ message: 'A valid amount is required' });
    }

    const stripe = new Stripe(stripeKey, { apiVersion: '2024-06-20' });

    try {
        const paymentIntent = await stripe.paymentIntents.create({
            amount: Math.round(numericAmount * 100),
            currency,
            metadata: {
                campaignId: campaignId || '',
                userId: req.user?._id?.toString?.() || ''
            }
        });

        res.json({ clientSecret: paymentIntent.client_secret });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to create payment intent' });
    }
};

module.exports = { createPaymentIntent };
