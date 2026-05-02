const express = require("express");
const router = express.Router();
const {
  getMedications,
  createMedication,
  updateMedicationStatus,
  deleteMedication,
} = require("../controllers/medicationController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", protect, getMedications);
router.post("/", protect, createMedication);
router.patch("/:id/status", protect, updateMedicationStatus);
router.delete("/:id", protect, deleteMedication);

module.exports = router;
