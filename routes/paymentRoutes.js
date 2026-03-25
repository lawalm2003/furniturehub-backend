const express = require('express');
const { createPayment, getPaymentById } = require('../controllers/paymentController')
const {protect} = require('../middleware/authMiddleware')

const router = express.Router();

// @route    POST /api/payment
// @desc     Process a payment
// @access   Protected
router.post('/', protect, createPayment );

// @route    GET /api/payment/:id

// @desc     Get Payment By Id
// @access   Protected
router.get('/:id', protect, getPaymentById);

module.exports = router;
