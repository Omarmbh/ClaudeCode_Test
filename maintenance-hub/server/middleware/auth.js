// Authentication middleware for BHP Maintenance Hub

export function requireAuth(req, res, next) {
  if (!req.session || !req.session.user) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  req.user = req.session.user;
  next();
}

export function requireRole(allowedRoles) {
  return (req, res, next) => {
    if (!req.session || !req.session.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    if (!allowedRoles.includes(req.session.user.role)) {
      return res.status(403).json({ error: 'Access denied. Insufficient permissions.' });
    }

    req.user = req.session.user;
    next();
  };
}
