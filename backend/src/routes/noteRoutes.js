const express = require("express");
const router = express.Router();
const { getNotes, createNote, deleteNote } = require("../controllers/noteController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", protect, getNotes);
router.post("/", protect, createNote);
router.delete("/:id", protect, deleteNote);

module.exports = router;
