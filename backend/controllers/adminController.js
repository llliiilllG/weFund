const User = require('../models/User');
const Campaign = require('../models/Campaign');
const Comment = require('../models/Comment');
const Donation = require('../models/Donation');
const Notification = require('../models/Notification');

const deleteUser = async (req, res) => {
    const userId = req.params.userId;

    await Campaign.deleteMany({ creator: userId });
    await Comment.deleteMany({ user: userId });
    await Donation.deleteMany({ user: userId });
    await User.findByIdAndDelete(userId);

    res.json({ message: 'User and associated data deleted' });
};

const getAllUsers = async (req, res) => {
    const users = await User.find().select('-password');
    res.json(users);
};

const getAllCampaigns = async (req, res) => {
    try {
        const campaigns = await Campaign.find().populate('creator', 'name email');
        res.json(campaigns);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to fetch campaigns' });
    }
};

const adminDeleteCampaign = async (req, res) => {
    await Campaign.findByIdAndDelete(req.params.campaignId);
    res.json({ message: 'Campaign deleted by admin' });
};

const adminDeleteComment = async (req, res) => {
    await Comment.findByIdAndDelete(req.params.commentId);
    res.json({ message: 'Comment deleted by admin' });
};

const getPendingDonations = async (req, res) => {
    try {
        const donations = await Donation.find({ paymentStatus: 'pending' })
            .populate('user', 'name email')
            .populate('campaign', 'title')
            .sort({ createdAt: -1 });
        res.json(donations);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to fetch pending donations' });
    }
};

const updateDonationStatus = async (req, res) => {
    const { status } = req.body;
    const donation = await Donation.findById(req.params.donationId)
        .populate('campaign')
        .populate('user', 'name email');

    if (!donation) {
        return res.status(404).json({ message: 'Donation not found' });
    }

    if (!['confirmed', 'rejected'].includes(status)) {
        return res.status(400).json({ message: 'Invalid status update' });
    }

    if (donation.paymentStatus !== 'pending') {
        return res.status(400).json({ message: 'Only pending donations can be updated' });
    }

    donation.paymentStatus = status;
    await donation.save();

    if (status === 'confirmed') {
        const campaign = donation.campaign;
        if (campaign) {
            campaign.raisedAmount = Number(campaign.raisedAmount || 0) + Number(donation.amount || 0);
            await campaign.save();
        }
    }

    if (donation.user) {
        await Notification.create({
            user: donation.user?._id || donation.user,
            title: status === 'confirmed' ? 'Donation verified' : 'Donation rejected',
            message:
                status === 'confirmed'
                    ? `Your ${donation.paymentMethod?.toUpperCase?.() || 'wallet'} donation of $${Number(
                          donation.amount || 0
                      ).toFixed(2)} to "${donation.campaign?.title || 'a campaign'}" was verified.`
                    : `Your ${donation.paymentMethod?.toUpperCase?.() || 'wallet'} donation of $${Number(
                          donation.amount || 0
                      ).toFixed(2)} to "${donation.campaign?.title || 'a campaign'}" was rejected.`,
            type: 'donation'
        });
    }

    res.json({ message: `Donation ${status}`, donation });
};

module.exports = { 
    deleteUser, 
    getAllUsers, 
    getAllCampaigns, 
    adminDeleteCampaign, 
    adminDeleteComment,
    getPendingDonations,
    updateDonationStatus
};
