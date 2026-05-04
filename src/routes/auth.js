const express = require('express');
const router = express.Router();

// POST /api/auth/verify - Verify Clerk JWT token
router.post('/verify', (req, res) => {
  res.json({
    success: true,
    message: 'JWT verification endpoint - to be implemented in Sprint 1.2'
  });
});

// POST /api/auth/sync - Sync user data from Clerk
router.post('/sync', (req, res) => {
  res.json({
    success: true,
    message: 'User sync endpoint - to be implemented in Sprint 1.2'
  });
});

// GET /api/auth/me - Get current user
router.get('/me', (req, res) => {
  res.json({
    success: true,
    message: 'Get current user endpoint - to be implemented in Sprint 1.2'
  });
});

// PUT /api/auth/me - Update user profile
router.put('/me', (req, res) => {
  res.json({
    success: true,
    message: 'Update user endpoint - to be implemented in Sprint 1.2'
  });
});

module.exports = router;
