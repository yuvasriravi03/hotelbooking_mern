const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const generateToken = require('../utils/generateToken');

// POST /api/auth/register  (public)
const register = asyncHandler(async (req, res) => {
  // Pick fields explicitly. Never trust req.body.role, or anyone could register as admin.
  const { name, email, password } = req.body;

  const existing = await User.findOne({ email });
  if (existing) throw new ApiError(409, 'Email already registered');

  const user = await User.create({ name, email, password }); // role defaults to 'customer'

  res.status(201).json({ success: true, token: generateToken(user._id), user });
});

// POST /api/auth/login  (public)
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // password has select:false, so we must request it explicitly
  const user = await User.findOne({ email }).select('+password');

  // Same message for "no such email" and "wrong password" so attackers can't tell which
  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, 'Invalid email or password');
  }

  res.json({ success: true, token: generateToken(user._id), user });
});

// GET /api/auth/me  (any logged-in user)
const getMe = asyncHandler(async (req, res) => {
  res.json({ success: true, user: req.user });
});

module.exports = { register, login, getMe };
