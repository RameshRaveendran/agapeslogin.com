const express = require("express");
const router = express.Router();

// import controllers FIRST
const { register, login, logout } = require('../controllers/auth.controller');

// -------------------
// Auth Routes
// -------------------
router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);

module.exports = router;
