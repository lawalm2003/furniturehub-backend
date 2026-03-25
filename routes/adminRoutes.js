const express = require('express');
const { getAllUsers, deleteUser, getUserById, updateUserToAdmin } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

// Get all users (admin only)
router.get('/users', protect, admin, getAllUsers);

// Delete a user (admin only)
router.delete('/users/:id', protect, admin, deleteUser);

// Get a user by ID (admin only)
router.get('/users/:id', protect, admin, getUserById);

// Update user to admin (admin only)
router.put('/users/:id/admin', protect, admin, updateUserToAdmin);

module.exports = router;
