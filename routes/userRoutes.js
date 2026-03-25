const express = require('express');
const {registerUser, loginUser, getUserProfile} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// @route    POST /api/user/register
// @desc     Register user
// @access   Public
router.post('/register', registerUser);

// @route    POST /api/user/login
// @desc     Log in user
// @access   Public
router.post('/login', loginUser);

// @route    GET /api/user/profile
// @desc     Get user profile
// @access   Private
router.get('/profile', protect, getUserProfile);

module.exports = router;
