// middleware/role.middleware.js

module.exports = (requiredRole) => {
  return (req, res, next) => {
    try {
      // If user is not logged in
      if (!req.user) {
        return res.status(401).json({ error: "Not authenticated" });
      }

      // Check the user's role
      if (req.user.role !== requiredRole) {
        return res.status(403).json({ error: "Access denied. Admins only." });
      }

      next(); // allowed to continue
    } catch (err) {
      console.error("Role Middleware Error:", err);
      return res.status(500).json({ error: "Server error" });
    }
  };
};
