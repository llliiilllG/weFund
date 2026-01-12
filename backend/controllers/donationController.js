const Donation = require('../models/Donation');
const Campaign = require('../models/Campaign');
const User = require('../models/User');
const sendThankYouEmail = require('../utils/sendEmail');

const donateToCampaign = async (req, res) => {
    const { amount, message, paymentMethod = 'card' } = req.body;

    if (!amount || Number(amount) <= 0) {
        return res.status(400).json({ message: 'A valid amount is required' });
    }

    const campaign = await Campaign.findById(req.params.campaignId).populate('creator', 'name email');

    if (!campaign) return res.status(404).json({ message: 'Campaign not found' });

    const numericAmount = Number(amount);
    const paymentStatus = paymentMethod === 'card' ? 'confirmed' : 'pending';

    if (paymentStatus === 'confirmed') {
        campaign.raisedAmount = Number(campaign.raisedAmount || 0) + numericAmount;
        await campaign.save();
    }

    const donation = await Donation.create({
        user: req.user._id,
        campaign: campaign._id,
        amount: numericAmount,
        message,
        paymentMethod,
        paymentStatus
    });

    const donor = await User.findById(req.user._id);
    if (paymentStatus === 'confirmed') {
        await sendThankYouEmail(donor.email, campaign.creator.name, campaign.title);
    }
    
    res.status(201).json(donation);
};

const getDonationStats = async (req, res) => {
    try {
        const campaignId = req.params.campaignId;

        const donations = await Donation.find({
            campaign: campaignId,
            $or: [{ paymentStatus: { $exists: false } }, { paymentStatus: 'confirmed' }]
        });

        const totalAmount = donations.reduce((sum, d) => sum + d.amount, 0);
        const totalDonors = donations.length;
        const averageDonation = totalDonors > 0 ? (totalAmount / totalDonors).toFixed(2) : 0;

        res.json({
            totalAmount,
            totalDonors,
            averageDonation
        });
    } catch (err) {
        res.status(500).json({ message: 'Error fetching donation stats' });
    }
};

module.exports = { donateToCampaign,getDonationStats };
