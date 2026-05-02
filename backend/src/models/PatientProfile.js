const mongoose = require("mongoose");

const TREATMENT_STAGES = [
  "Consultation",
  "Tests",
  "Stimulation",
  "Egg Retrieval",
  "Embryo Transfer",
  "Pregnancy Test",
  "Follow-up",
];

const patientProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    age: { type: Number, min: 0 },
    treatmentStage: { type: String, enum: TREATMENT_STAGES, default: "Consultation" },
    doctorName: { type: String, trim: true },
    clinicName: { type: String, trim: true },
    emergencyContact: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PatientProfile", patientProfileSchema);
