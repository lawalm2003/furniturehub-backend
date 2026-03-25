const Order = require('../models/Order');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const createOrder = async (req, res) => {
  const { orderItems } = req.body;
  const userId = req.user._id;

  if (!orderItems || orderItems.length === 0) {
    return res.status(400).json({ message: 'No order items' });
  }

  // Calculate total price on the server-side
  const totalPrice = orderItems.reduce((total, item) => total + item.qty * item.price, 0);

  let existingOrder = await Order.findOne({ user: userId, isPaid: false });

  if (existingOrder) {
    // Update the existing order with the new item
    existingOrder.orderItems.push(...orderItems);
    existingOrder.totalPrice += totalPrice;
    await existingOrder.save();
    return res.json(existingOrder);
  }

  const order = new Order({
    user: userId,
    orderItems,
    totalPrice,
  });

  const createdOrder = await order.save();
  res.status(201).json(createdOrder);
};


// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (order) {
    res.json(order);
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
};

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find({}).populate('user', 'name email'); // Populate user data

        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch orders', error: error.message });
    }
};

// @desc    Get logged in user's orders
// @route   GET /api/orders/myorders
// @access  Private
const getUserOrders = async (req, res) => {
    try {
      const orders = await Order.find({ user: req.user._id });
  
      res.status(200).json(orders);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch user orders', error: error.message });
    }
};


// @desc    Update order to paid
// @route   PUT /api/orders/:id/pay
// @access  Private
const updateOrderToPaid = async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (order) {
    order.isPaid = true;
    order.paidAt = Date.now();
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
};

// @desc    Update order to delivered
// @route   PUT /api/orders/:id/deliver
// @access  Private
const updateOrderToDelivered = async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (order) {
    order.isDelivered = true;
    order.deliveredAt = Date.now();
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
};

// @desc    Remove order item from an existing order
// @route   PUT /api/orders/:orderId/remove-item
// @access  Private
const removeOrderItem = async (req, res) => {
  const { orderItemId } = req.body;  // Get the item to be removed
  const order = await Order.findById(req.params.orderId);

  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }

  // Find the item to be removed
  const itemToRemove = order.orderItems.find(item => item._id.toString() === orderItemId);

  if (!itemToRemove) {
    return res.status(404).json({ message: 'Order item not found' });
  }

  // Remove the item from the orderItems array
  order.orderItems = order.orderItems.filter(item => item._id.toString() !== orderItemId);

  // Recalculate the total price after the removal
  order.totalPrice = order.orderItems.reduce((total, item) => total + item.price * item.qty, 0);

  // Save the updated order
  const updatedOrder = await order.save();
  res.status(200).json(updatedOrder);
};


module.exports = { createOrder, getOrderById, updateOrderToPaid, updateOrderToDelivered, getAllOrders, getUserOrders, removeOrderItem };
 