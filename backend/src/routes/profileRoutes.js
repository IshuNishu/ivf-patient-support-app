const express = require("express");
const router = express.Router();
const { getProfile, createProfile, updateProfile } = require("../controllers/profileController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", protect, getProfile);
router.post("/", protect, createProfile);
router.put("/", protect, updateProfile);

module.exports = router;
