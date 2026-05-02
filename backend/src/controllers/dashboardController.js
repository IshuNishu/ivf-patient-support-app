const PatientProfile = require("../models/PatientProfile");
const Appointment = require("../models/Appointment");
const Medication = require("../models/Medication");

// GET /api/dashboard/summary
const getDashboardSummary = async (req, res) => {
  try {
    const profile = await PatientProfile.findOne({ userId: req.user._id });

    const today = new Date().toISOString().split("T")[0];

    const nextAppointment = await Appointment.findOne({
      userId: req.user._id,
      status: "Upcoming",
      date: { $gte: today },
    }).sort({ date: 1, time: 1 });

    const todayMedication = await Medication.findOne({
      userId: req.user._id,
      status: "Pending",
    }).sort({ time: 1 });

    const STAGES = [
      "Consultation", "Tests", "Stimulation",
      "Egg Retrieval", "Embryo Transfer", "Pregnancy Test", "Follow-up",
    ];
    const currentStage = profile?.treatmentStage || "Consultation";
    const stageIndex = STAGES.indexOf(currentStage);
    const progress = Math.round(((stageIndex + 1) / STAGES.length) * 100);

    res.json({
      success: true,
      summary: {
        patient: {
          name: req.user.name,
          email: req.user.email,
          treatmentStage: currentStage,
          doctorName: profile?.doctorName || null,
          clinicName: profile?.clinicName || null,
          stageProgress: progress,
        },
        nextAppointment: nextAppointment || null,
        todayMedication: todayMedication || null,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getDashboardSummary };
