const express = require('express');
const { register, login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const validate = require('../middleware/validate');
const { registerRules, loginRules } = require('../validators/authValidators');

const router = express.Router();

router.post('/register', registerRules, validate, register);
router.post('/login', loginRules, validate, login);
router.get('/me', protect, getMe);

// TEMPORARY test route to prove the admin guard works. We delete it in Phase 2.
router.get('/admin-check', protect, authorize('admin'), (req, res) => {
  res.json({ success: true, message: `Welcome admin ${req.user.name}` });
});

module.exports = router;
