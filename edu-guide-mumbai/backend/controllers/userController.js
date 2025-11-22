const { promisePool } = require('../config/database');

// @desc    Save/bookmark a college
// @route   POST /api/user/saved-colleges
// @access  Private
const saveCollege = async (req, res, next) => {
    try {
        const { college_id } = req.body;
        const userId = req.user.user_id;

        if (!college_id) {
            return res.status(400).json({
                success: false,
                message: 'Please provide college ID'
            });
        }

        // Check if college exists
        const [colleges] = await promisePool.query(
            'SELECT college_id FROM colleges WHERE college_id = ?',
            [college_id]
        );

        if (colleges.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'College not found'
            });
        }

        // Check if already saved
        const [existing] = await promisePool.query(
            'SELECT saved_id FROM saved_colleges WHERE user_id = ? AND college_id = ?',
            [userId, college_id]
        );

        if (existing.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'College already saved'
            });
        }

        // Save college
        await promisePool.query(
            'INSERT INTO saved_colleges (user_id, college_id) VALUES (?, ?)',
            [userId, college_id]
        );

        res.status(201).json({
            success: true,
            message: 'College saved successfully'
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get saved colleges
// @route   GET /api/user/saved-colleges
// @access  Private
const getSavedColleges = async (req, res, next) => {
    try {
        const userId = req.user.user_id;

        const [savedColleges] = await promisePool.query(`
            SELECT
                c.*,
                sc.created_at as saved_at,
                GROUP_CONCAT(DISTINCT s.stream_name) as streams
            FROM saved_colleges sc
            INNER JOIN colleges c ON sc.college_id = c.college_id
            LEFT JOIN college_streams cs ON c.college_id = cs.college_id
            LEFT JOIN streams s ON cs.stream_id = s.stream_id
            WHERE sc.user_id = ? AND c.status = 'active'
            GROUP BY c.college_id
            ORDER BY sc.created_at DESC
        `, [userId]);

        res.json({
            success: true,
            data: savedColleges
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Remove saved college
// @route   DELETE /api/user/saved-colleges/:collegeId
// @access  Private
const removeSavedCollege = async (req, res, next) => {
    try {
        const { collegeId } = req.params;
        const userId = req.user.user_id;

        const [result] = await promisePool.query(
            'DELETE FROM saved_colleges WHERE user_id = ? AND college_id = ?',
            [userId, collegeId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Saved college not found'
            });
        }

        res.json({
            success: true,
            message: 'College removed from saved list'
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Check if college is saved
// @route   GET /api/user/saved-colleges/check/:collegeId
// @access  Private
const checkSavedCollege = async (req, res, next) => {
    try {
        const { collegeId } = req.params;
        const userId = req.user.user_id;

        const [saved] = await promisePool.query(
            'SELECT saved_id FROM saved_colleges WHERE user_id = ? AND college_id = ?',
            [userId, collegeId]
        );

        res.json({
            success: true,
            is_saved: saved.length > 0
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get user dashboard stats
// @route   GET /api/user/dashboard
// @access  Private
const getDashboard = async (req, res, next) => {
    try {
        const userId = req.user.user_id;

        // Count saved colleges
        const [savedCount] = await promisePool.query(
            'SELECT COUNT(*) as count FROM saved_colleges WHERE user_id = ?',
            [userId]
        );

        // Count reviews
        const [reviewCount] = await promisePool.query(
            'SELECT COUNT(*) as count FROM reviews WHERE user_id = ?',
            [userId]
        );

        // Get recent saved colleges
        const [recentSaved] = await promisePool.query(`
            SELECT
                c.college_id,
                c.college_name,
                c.city,
                c.average_rating,
                sc.created_at as saved_at
            FROM saved_colleges sc
            INNER JOIN colleges c ON sc.college_id = c.college_id
            WHERE sc.user_id = ?
            ORDER BY sc.created_at DESC
            LIMIT 5
        `, [userId]);

        // Get recent reviews
        const [recentReviews] = await promisePool.query(`
            SELECT
                r.review_id,
                r.rating,
                r.review_title,
                r.status,
                r.created_at,
                c.college_name
            FROM reviews r
            INNER JOIN colleges c ON r.college_id = c.college_id
            WHERE r.user_id = ?
            ORDER BY r.created_at DESC
            LIMIT 5
        `, [userId]);

        res.json({
            success: true,
            data: {
                stats: {
                    saved_colleges: savedCount[0].count,
                    total_reviews: reviewCount[0].count
                },
                recent_saved: recentSaved,
                recent_reviews: recentReviews
            }
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    saveCollege,
    getSavedColleges,
    removeSavedCollege,
    checkSavedCollege,
    getDashboard
};
