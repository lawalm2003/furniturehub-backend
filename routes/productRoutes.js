const express = require('express');
const {getAllProducts, getProductById, createProduct, updateProduct, deleteProduct, getProductsByCategory} = require('../controllers/productController');
const { addReview, getProductReviews } = require('../controllers/reviewController')
const {protect, admin} = require('../middleware/authMiddleware');
const Product = require('../models/Product');
const {paginatedResult} = require('../middleware/paginationMiddleware')

const router = express.Router();

// @route    GET /api/products
// @desc     Fetch all products
// @access   Public
router.get('/', paginatedResult(Product), getAllProducts);

// @route    GET /api/products/:id
// @desc     Fetch single product by ID
// @access   Public
router.get('/:id', getProductById);

// @desc    Get all products by category
// @route   GET /api/products/category/:category
// @access  Public
router.get('/category/:category', getProductsByCategory);

// @route    POST /api/products
// @desc     Create a new product
// @access   Protected, Admin
router.post('/', protect, admin, createProduct);

// @route    PUT /api/products/:id
// @desc     Update a product
// @access   Protected, Admin
router.put('/:id', protect, admin, updateProduct);

// @route    DELETE /api/products/:id
// @desc     Delete a product
// @access   Protected, Admin
router.delete('/:id', protect, admin, deleteProduct);


//Review Routes

// @route    GET /api/products/:productId/reviews
// @desc     Get reviews for a product
// @access   Public
router.get('/:productId/reviews', getProductReviews);

// @route    POST /api/products/:productId/reviews
// @desc     Add a review
// @access   Protected
router.post('/:productId/reviews', protect, addReview);

module.exports = router;
