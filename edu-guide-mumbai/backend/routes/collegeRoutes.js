const express = require('express');
const router = express.Router();
const {
    getColleges,
    getCollegeById,
    getFeaturedColleges,
    compareColleges,
    autocompleteSearch
} = require('../controllers/collegeController');
const { optionalAuth } = require('../middleware/auth');

// Public routes
router.get('/', getColleges);
router.get('/featured', getFeaturedColleges);
router.get('/search/autocomplete', autocompleteSearch);
router.get('/:id', getCollegeById);
router.post('/compare', optionalAuth, compareColleges);

module.exports = router;
