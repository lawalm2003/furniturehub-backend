const User = require('../models/User');
const generateToken = require('../utils/generateToken')

// @desc    Register a new user
// @route   POST /api/users/register
// @access  Public
const registerUser = async (req, res) => {
  const { name, email, password, isAdmin } = req.body;

  // Check if all required fields are present
  if (!name || !email || !password) {
    return res.status(400).json({ msg: 'Please fill all required fields' });
  }

  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400).json({msg: 'User already exists'});
    throw new Error('User already exists');
  }

  const user = await User.create({
    name,
    email,
    password,
    isAdmin
  });

  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id),
    });
  } else {
    res.status(400).json({msg: 'Invalid user data'});
    throw new Error('Invalid user data');
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/users/login
// @access  Public
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } else {
    res.status(401).json({msg: 'Invalid email or password'});
    throw new Error('Invalid email or password');
  }
};

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin
    });
  } else {
    res.status(404).json({msg:'User not found'});
    throw new Error('User not found');
  }
};

module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
};
