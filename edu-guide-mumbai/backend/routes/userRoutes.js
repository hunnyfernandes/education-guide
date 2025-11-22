const express = require('express');
const router = express.Router();
const {
    saveCollege,
    getSavedColleges,
    removeSavedCollege,
    checkSavedCollege,
    getDashboard
} = require('../controllers/userController');
const { verifyToken } = require('../middleware/auth');

// All user routes require authentication
router.use(verifyToken);

router.get('/dashboard', getDashboard);
router.post('/saved-colleges', saveCollege);
router.get('/saved-colleges', getSavedColleges);
router.delete('/saved-colleges/:collegeId', removeSavedCollege);
router.get('/saved-colleges/check/:collegeId', checkSavedCollege);

module.exports = router;
