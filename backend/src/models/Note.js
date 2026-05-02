const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    content: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ["General", "Medicine", "Appointment", "Treatment"],
      default: "General",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Note", noteSchema);
