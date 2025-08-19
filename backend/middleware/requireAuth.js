// Authorization middleware: requires logged-in user; optional role allowlist (allowedRoles).

module.exports = function requireAuth(allowedRoles = []) {
  return (req, res, next) => {
    let user = req.user;

    // Try reading user from 'user' cookie if not on req.user
    if (!user && req.cookies?.user) {
      try {
        user = JSON.parse(req.cookies.user);
      } catch (err) {
        return res.status(401).json({ message: 'שגיאה בפענוח המשתמש' });
      }
    }

    // Block if no user or no role
    if (!user || !user.role) {
      return res.status(401).json({ message: 'לא מחובר' });
    }

    // If allowlist provided, enforce role membership; empty list = any authenticated user
    if (allowedRoles.length && !allowedRoles.includes(user.role)) {
      return res.status(403).json({ message: 'אין לך הרשאה' });
    }

    // Attach to request for downstream handlers
    req.user = user;

    next();
  };
};
