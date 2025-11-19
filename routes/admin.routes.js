const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

// Admin dashboard route
router.get("/dashboard", auth, role("admin"), (req, res) => {
  res.json({
    message: "Welcome Admin!",
    user: req.user
  });
});

module.exports = router;
