const ApiError = require('../utils/ApiError');

// Authorization: "are you allowed?" Must run AFTER protect (needs req.user).
// Usage: router.get('/x', protect, authorize('admin'), handler)
const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return next(new ApiError(403, 'You do not have permission to perform this action'));
  }
  next();
};

module.exports = { authorize };
