const express = require('express');
const router = express.Router();
const {
    getDashboardStats,
    getPendingReviews,
    updateReviewStatus,
    createCollege,
    updateCollege,
    deleteCollege,
    getUsers,
    getStreams
} = require('../controllers/adminController');
const { verifyToken, isAdmin } = require('../middleware/auth');

// All admin routes require authentication and admin role
router.use(verifyToken);
router.use(isAdmin);

// Dashboard
router.get('/dashboard', getDashboardStats);

// Reviews management
router.get('/reviews/pending', getPendingReviews);
router.put('/reviews/:id/status', updateReviewStatus);

// College management
router.post('/colleges', createCollege);
router.put('/colleges/:id', updateCollege);
router.delete('/colleges/:id', deleteCollege);

// User management
router.get('/users', getUsers);

// Streams
router.get('/streams', getStreams);

module.exports = router;
