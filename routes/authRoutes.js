const authMiddleware = require("../middleware/authMiddleware");

const express = require("express");
const router = express.Router();

const {
  register,
  login,
  refresh,
  profile,
} = require("../controllers/authController");

router.post("/register", register);
router.post("/login", login);
router.post("/refresh", refresh);
router.get("/profile", authMiddleware, profile);

module.exports = router;
