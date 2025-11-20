const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");


// Admin Dashboard Page
router.get("/dashboard", auth, role("admin"), (req, res) => {
  res.render("admin-dashboard", { user: req.user });
});

module.exports = router;







