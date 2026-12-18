const { validationResult } = require('express-validator');
const ApiError = require('../utils/ApiError');

// Placed after a rule array in a route. If any rule failed, stop with a 400.
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();
  const message = errors.array().map((e) => e.msg).join(', ');
  next(new ApiError(400, message));
};

module.exports = validate;
