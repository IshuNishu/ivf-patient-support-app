const mongoose = require("mongoose");

const medicationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    medicineName: { type: String, required: true, trim: true },
    dosage: { type: String, required: true, trim: true },
    time: { type: String, required: true },
    instructions: { type: String, trim: true },
    status: {
      type: String,
      enum: ["Pending", "Taken", "Missed"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Medication", medicationSchema);
