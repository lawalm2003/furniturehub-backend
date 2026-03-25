const express = require('express');
const { createOrder, getOrderById, getAllOrders, getUserOrders, updateOrderToPaid, updateOrderToDelivered, removeOrderItem} = require('../controllers/orderController')
const {protect, admin} = require('../middleware/authMiddleware')

const router = express.Router();

// @route    POST /api/orders
// @desc     Create a new order
// @access   Protected
router.post('/', protect, createOrder);

// @route    GET /api/orders/myorders
// @desc     Get logged-in user's orders
// @access   Protected
router.get('/myorders', protect, getUserOrders);

// @route    GET /api/orders/:id
// @desc     Get order by ID
// @access   Protected
router.get('/:id', protect, getOrderById);

// @route    PUT /api/orders/:id/pay
// @desc     Update order to paid
// @access   Protected
router.put('/:id/pay', protect, updateOrderToPaid);

// @route    PUT /api/orders/:id/deliver
// @desc     Update order to delivered
// @access   Protected, Admin
router.put('/:id/deliver', protect, admin, updateOrderToDelivered);

// @route    GET /api/orders
// @desc     Get all orders
// @access   Protected, Admin
router.get('/', protect, admin, getAllOrders);

// @desc    Remove order item from an existing order
// @route   PUT /api/orders/:orderId/remove-item
// @access  Private
router.put('/:orderId/remove-item', protect, removeOrderItem)

module.exports = router;
