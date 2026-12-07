/**
 * CareerPath - Admin & Role Authorization Middleware
 */

function requireAdmin(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ success: false, message: 'Authentication required.' });
  }

  const role = (req.user.role || '').toUpperCase();
  if (role !== 'ADMIN' && role !== 'CONTENT_MANAGER') {
    return res.status(403).json({
      success: false,
      message: 'Forbidden. You do not possess administrator credentials to access this endpoint.'
    });
  }

  next();
}

module.exports = {
  requireAdmin
};
