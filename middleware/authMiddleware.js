const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  // Get token from x-auth-token header
  const token = req.headers['x-auth-token'];

  // Check if the token exists
  if (!token) {
    res.status(401).json({ msg: 'Not authorized, no token' });
    return;
  }

  try {
    // Verify the token using the secret
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Fetch the user from the database, excluding the password field
    req.user = await User.findById(decoded.id).select('-password');

    // Proceed to the next middleware or route
    next();
  } catch (error) {
    res.status(401).json({ msg: 'Not authorized, token failed' });
  }
};

const admin = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    res.status(401).json({ msg: 'Not authorized as an admin' });
    throw new Error('Not authorized as an admin');
  }
};

module.exports = { protect, admin };
