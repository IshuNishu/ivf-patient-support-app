const Appointment = require("../models/Appointment");

// GET /api/appointments
const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ userId: req.user._id }).sort({ date: 1 });
    res.json({ success: true, appointments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/appointments
const createAppointment = async (req, res) => {
  try {
    const { title, doctorName, date, time, status, notes } = req.body;
    if (!title || !doctorName || !date || !time) {
      return res.status(400).json({ success: false, message: "title, doctorName, date, and time are required" });
    }
    const appointment = await Appointment.create({
      userId: req.user._id,
      title,
      doctorName,
      date,
      time,
      status,
      notes,
    });
    res.status(201).json({ success: true, message: "Appointment created", appointment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PUT /api/appointments/:id
const updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findOne({ _id: req.params.id, userId: req.user._id });
    if (!appointment) {
      return res.status(404).json({ success: false, message: "Appointment not found" });
    }
    const { title, doctorName, date, time, status, notes } = req.body;
    const updated = await Appointment.findByIdAndUpdate(
      req.params.id,
      { title, doctorName, date, time, status, notes },
      { new: true, runValidators: true }
    );
    res.json({ success: true, message: "Appointment updated", appointment: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/appointments/:id
const deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findOne({ _id: req.params.id, userId: req.user._id });
    if (!appointment) {
      return res.status(404).json({ success: false, message: "Appointment not found" });
    }
    await Appointment.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Appointment deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getAppointments, createAppointment, updateAppointment, deleteAppointment };
