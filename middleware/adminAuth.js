const crypto = require('crypto');

const sessions = new Map();
const SESSION_TTL = 60 * 60 * 1000;

function createSession() {
  const token = crypto.randomBytes(24).toString('hex');
  sessions.set(token, Date.now() + SESSION_TTL);

  return token;
}

function deleteSession(token) {
  sessions.delete(token);
}

function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      message: 'Unauthorized'
    });
  }

  const token = authHeader.replace('Bearer ', '');

  const expiresAt = sessions.get(token);

  if (!expiresAt || Date.now() >= expiresAt) {
    sessions.delete(token);
    return res.status(401).json({
      message: 'Unauthorized'
    });
  }

  next();
}

module.exports = {
  createSession,
  deleteSession,
  requireAdmin
};
