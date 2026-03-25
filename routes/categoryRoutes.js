const express = require('express');
const {getCategories, getCategoryById, addCategory, updateCategory, deleteCategory} = require('../controllers/categoryController');
const { getProductById } = require('../controllers/productController');
const {protect, admin} = require('../middleware/authMiddleware')

const router = express.Router();

// @route    GET /api/categories
// @desc     Get all categories
// @access   Public
router.get('/', getCategories);

// @route    GET /api/categories/:id
// @desc     Get category by ID
// @access   Public
router.get('/:id', getCategoryById);

// @route    POST /api/categories
// @desc     Create a new category
// @access   Protected, Admin
router.post('/', protect, admin, addCategory);

// @route    PUT /api/categories/:id
// @desc     Update a category
// @access   Protected, Admin
router.put('/:id', protect, admin, updateCategory);

// @route    DELETE /api/categories/:id
// @desc     Delete a category
// @access   Protected, Admin
router.delete('/:id', protect, admin, deleteCategory);

module.exports = router;
