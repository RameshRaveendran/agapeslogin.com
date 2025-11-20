// middleware/auth.middleware.js
const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {
    // get token from cookie
    const token = req.cookies.token;

    if (!token) {
      return res.redirect('/auth/login')
      // return res.status(401).json({ error: "Not authenticated haha" });
    }

    // verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // attach user info to req
    req.user = decoded;

    // 🚫 Prevent browser from caching protected pages
    res.setHeader("Cache-Control", "no-store");

    next(); // allow to continue to next step
  } catch (err) {
    console.error("Auth Middleware Error:", err);
    
    return res.redirect('/auth/login')
    // return res.status(401).json({ error: "Invalid or expired token" });
  }
};
