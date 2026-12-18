const jwt = require('jsonwebtoken');

// The payload only holds the user id. Role is read from the DB on every request,
// so a role change or deleted account takes effect immediately.
const generateToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

module.exports = generateToken;
