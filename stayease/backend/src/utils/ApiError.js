class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true; // an expected error (bad input, not found), not a bug
  }
}

module.exports = ApiError;
