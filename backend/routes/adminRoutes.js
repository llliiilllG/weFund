const express = require('express');
const router = express.Router();
const { protect, isAdmin } = require('../middlewares/authMiddleware');
const {
    deleteUser,
    getAllUsers,
    getAllCampaigns,
    adminDeleteCampaign,
    adminDeleteComment,
    getPendingDonations,
    updateDonationStatus
} = require('../controllers/adminController');

router.delete('/user/:userId', protect, isAdmin, deleteUser);
router.get('/users', protect, isAdmin, getAllUsers);
router.get('/campaigns', protect, isAdmin, getAllCampaigns);
router.delete('/campaign/:campaignId', protect, isAdmin, adminDeleteCampaign);
router.delete('/comment/:commentId', protect, isAdmin, adminDeleteComment);
router.get('/donations/pending', protect, isAdmin, getPendingDonations);
router.patch('/donations/:donationId/status', protect, isAdmin, updateDonationStatus);

module.exports = router;
