const Medication = require("../models/Medication");

// GET /api/medications
const getMedications = async (req, res) => {
  try {
    const medications = await Medication.find({ userId: req.user._id }).sort({ time: 1 });
    res.json({ success: true, medications });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/medications
const createMedication = async (req, res) => {
  try {
    const { medicineName, dosage, time, instructions, status } = req.body;
    if (!medicineName || !dosage || !time) {
      return res.status(400).json({ success: false, message: "medicineName, dosage, and time are required" });
    }
    const medication = await Medication.create({
      userId: req.user._id,
      medicineName,
      dosage,
      time,
      instructions,
      status,
    });
    res.status(201).json({ success: true, message: "Medication added", medication });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PATCH /api/medications/:id/status
const updateMedicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ["Pending", "Taken", "Missed"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ success: false, message: `Status must be one of: ${allowed.join(", ")}` });
    }
    const medication = await Medication.findOne({ _id: req.params.id, userId: req.user._id });
    if (!medication) {
      return res.status(404).json({ success: false, message: "Medication not found" });
    }
    medication.status = status;
    await medication.save();
    res.json({ success: true, message: "Status updated", medication });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/medications/:id
const deleteMedication = async (req, res) => {
  try {
    const medication = await Medication.findOne({ _id: req.params.id, userId: req.user._id });
    if (!medication) {
      return res.status(404).json({ success: false, message: "Medication not found" });
    }
    await Medication.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Medication deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getMedications, createMedication, updateMedicationStatus, deleteMedication };
