// Express 4 does not catch errors thrown inside async functions.
// This wrapper forwards any rejected promise to next(), so our errorHandler sees it.
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
