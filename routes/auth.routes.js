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

// show login page
router.get('/login', (req, res) => {
    res.render('login');
});

// show register page
router.get('/register', (req, res) => {
    res.render('register');
});
// logout

router.get('/logout', (req, res) => {
    res.clearCookie(process.env.COOKIE_NAME);
    res.setHeader("Cache-Control", "no-store");
    res.redirect('/auth/login');
});




module.exports = router;
