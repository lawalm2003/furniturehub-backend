const Payment = require('../models/Payment');

// @desc    Create new payment
// @route   POST /api/payments
// @access  Private
const createPayment = async (req, res) => {
  const { order, paymentMethod, amount } = req.body;

  if (!order || !paymentMethod || !amount) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const payment = new Payment({
    user: req.user._id,
    order,
    paymentMethod,
    amount,
    isPaid: true,
    paidAt: Date.now(),
  });

  const createdPayment = await payment.save();
  res.status(201).json(createdPayment);
};

// @desc    Get payment by ID
// @route   GET /api/payments/:id
// @access  Private
const getPaymentById = async (req, res) => {
  const payment = await Payment.findById(req.params.id);

  if (payment) {
    res.json(payment);
  } else {
    res.status(404).json({ message: 'Payment not found' });
  }
};

module.exports = { createPayment, getPaymentById };
