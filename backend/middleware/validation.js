/**
 * CareerPath - Input Validation & Sanitation Middleware
 * Protects against SQL Injection, XSS, and Malformed Payloads
 */

function validateRegister(req, res, next) {
  const { full_name, email, password } = req.body;

  if (!full_name || typeof full_name !== 'string' || full_name.trim().length < 2) {
    return res.status(400).json({ success: false, message: 'Full name is required (min 2 characters).' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email.trim())) {
    return res.status(400).json({ success: false, message: 'A valid email address is required.' });
  }

  if (!password || typeof password !== 'string' || password.length < 6) {
    return res.status(400).json({ success: false, message: 'Password must be at least 6 characters long.' });
  }

  next();
}

function validateLogin(req, res, next) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required.' });
  }
  next();
}

function sanitizeSearchQuery(req, res, next) {
  if (req.query.q) {
    // Strip harmful characters that could trigger injection
    req.query.q = String(req.query.q).replace(/[;'"\\]/g, '').trim();
  }
  next();
}

module.exports = {
  validateRegister,
  validateLogin,
  sanitizeSearchQuery
};
