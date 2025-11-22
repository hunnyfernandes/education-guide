const express = require('express');
const router = express.Router();
const {
    getCollegeReviews,
    createReview,
    updateReview,
    deleteReview,
    markHelpful,
    getMyReviews
} = require('../controllers/reviewController');
const { verifyToken } = require('../middleware/auth');

// Public routes
router.get('/college/:collegeId', getCollegeReviews);
router.put('/:id/helpful', markHelpful);

// Private routes
router.post('/', verifyToken, createReview);
router.get('/my-reviews', verifyToken, getMyReviews);
router.put('/:id', verifyToken, updateReview);
router.delete('/:id', verifyToken, deleteReview);

module.exports = router;
