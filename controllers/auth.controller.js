// controllers/auth.controller.js
require('dotenv').config();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const COOKIE_NAME = process.env.COOKIE_NAME || 'token';
const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h';

// cookie options (adjust for production)
const COOKIE_OPTIONS = {
  httpOnly: true,
  // secure: true, // enable when using HTTPS in production
  sameSite: 'lax',
  maxAge: 1000 * 60 * 60 // 1 hour
};
// Register
const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.render("register", { error: "All fields required" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.render("register", { error: "Email already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashed,
      role: role || "user"
    });

    // Create JWT token
    const payload = { id: user._id, email: user.email, role: user.role };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

    // Set cookie
    res.cookie(COOKIE_NAME, token, COOKIE_OPTIONS);

    // Auto redirect based on role
    if (user.role === "admin") {
      return res.redirect("/admin/dashboard");
    }

    return res.redirect("/dashboard/user");
  } catch (err) {
    console.error("Register error:", err);
    return res.render("register", { error: "Server error" });
  }
};

// Login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ error: 'Invalid credentials' });

    const payload = { id: user._id, email: user.email, role: user.role };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

    // set cookie
    res.cookie(COOKIE_NAME, token, COOKIE_OPTIONS);

    const userSafe = { id: user._id, name: user.name, email: user.email, role: user.role };
    // Redirect based on role
    if (user.role === "admin") {
    return res.redirect("/admin/dashboard");
}

return res.redirect("/dashboard/user");
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
};
// Logout
const logout = async (req, res) => {
  try {
    res.clearCookie(COOKIE_NAME, { httpOnly: true, sameSite: 'lax' });
    return res.json({ message: 'Logged out' });
  } catch (err) {
    console.error('Logout error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { register, login, logout };
