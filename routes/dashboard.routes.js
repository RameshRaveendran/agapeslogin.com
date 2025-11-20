const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth.middleware");

// User Dashboard Page
router.get("/user", auth, (req, res) => {
  res.render("user-dashboard", { user: req.user });
});

module.exports = router;
