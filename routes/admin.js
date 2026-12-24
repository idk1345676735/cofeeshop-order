const express = require('express');

const {
  createSession,
  deleteSession,
  requireAdmin
} = require('../middleware/adminAuth');

const router = express.Router();

const ADMIN_LOGIN = process.env.ADMIN_LOGIN;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

if (!ADMIN_LOGIN || !ADMIN_PASSWORD) {
  throw new Error('Admin credentials are not configured');
}


router.post('/login', (req, res) => {
  const { login, password } = req.body;

  if (
    login !== ADMIN_LOGIN ||
    password !== ADMIN_PASSWORD
  ) {
    return res.status(401).json({
      error: 'Невірний логін або пароль'
    });
  }

  const token = createSession();

  res.json({
    token
  });
});


router.post('/logout', (req, res) => {
  const authHeader = req.headers.authorization;

  if (authHeader) {
    const token = authHeader.replace('Bearer ', '');
    deleteSession(token);
  }

  res.json({
    success: true
  });
});

router.get('/session', requireAdmin, (req, res) => {
  res.json({ valid: true });
});

module.exports = router;
