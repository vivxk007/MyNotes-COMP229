const express = require("express");
const users = require("../controllers/userController");
const requireAuth = require("../middleware/auth");

const router = express.Router();

router.post("/register", users.register);
router.post("/login", users.login);
router.get("/me", requireAuth, users.getProfile);
router.patch("/me", requireAuth, users.updateProfile);
router.delete("/me", requireAuth, users.deleteProfile);

module.exports = router;
