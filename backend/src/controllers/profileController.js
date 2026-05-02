const PatientProfile = require("../models/PatientProfile");

// GET /api/profile
const getProfile = async (req, res) => {
  try {
    const profile = await PatientProfile.findOne({ userId: req.user._id });
    if (!profile) {
      return res.status(404).json({ success: false, message: "Profile not found" });
    }
    res.json({ success: true, profile });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/profile
const createProfile = async (req, res) => {
  try {
    const existing = await PatientProfile.findOne({ userId: req.user._id });
    if (existing) {
      return res.status(400).json({ success: false, message: "Profile already exists. Use PUT to update." });
    }
    const { age, treatmentStage, doctorName, clinicName, emergencyContact } = req.body;
    if (age !== undefined && (isNaN(age) || age < 0)) {
      return res.status(400).json({ success: false, message: "Age must be a positive number" });
    }
    const profile = await PatientProfile.create({
      userId: req.user._id,
      age,
      treatmentStage,
      doctorName,
      clinicName,
      emergencyContact,
    });
    res.status(201).json({ success: true, message: "Profile created", profile });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PUT /api/profile
const updateProfile = async (req, res) => {
  try {
    const { age, treatmentStage, doctorName, clinicName, emergencyContact } = req.body;
    if (age !== undefined && (isNaN(age) || age < 0)) {
      return res.status(400).json({ success: false, message: "Age must be a positive number" });
    }
    const profile = await PatientProfile.findOneAndUpdate(
      { userId: req.user._id },
      { age, treatmentStage, doctorName, clinicName, emergencyContact },
      { new: true, upsert: true, runValidators: true }
    );
    res.json({ success: true, message: "Profile updated", profile });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getProfile, createProfile, updateProfile };
