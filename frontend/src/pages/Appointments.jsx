import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { getAppointments, createAppointment, updateAppointment, deleteAppointment } from "../services/api";

const STATUS_COLORS = { Upcoming: ["#e0f2fe","#0369a1"], Completed: ["#d1fae5","#065f46"], Cancelled: ["#fee2e2","#991b1b"] };
const emptyForm = { title: "", doctorName: "", date: "", time: "", status: "Upcoming", notes: "" };

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [showForm, setShowForm] = useState(false);

  const load = async () => {
    try {
      const { data } = await getAppointments();
      setAppointments(data.appointments);
    } catch { setMsg({ type: "error", text: "Failed to load appointments." }); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await updateAppointment(editing, form);
        setMsg({ type: "success", text: "Appointment updated!" });
      } else {
        await createAppointment(form);
        setMsg({ type: "success", text: "Appointment added!" });
      }
      setForm(emptyForm); setEditing(null); setShowForm(false); load();
    } catch (err) {
      setMsg({ type: "error", text: err.response?.data?.message || "Operation failed." });
    }
  };

  const handleEdit = (a) => { setForm({ title: a.title, doctorName: a.doctorName, date: a.date, time: a.time, status: a.status, notes: a.notes || "" }); setEditing(a._id); setShowForm(true); };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this appointment?")) return;
    try { await deleteAppointment(id); setMsg({ type: "success", text: "Deleted." }); load(); }
    catch { setMsg({ type: "error", text: "Delete failed." }); }
  };

  const handleStatusChange = async (id, status) => {
    try { await updateAppointment(id, { status }); load(); }
    catch { setMsg({ type: "error", text: "Status update failed." }); }
  };

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.title}>Appointments</h2>
          <button style={styles.addBtn} onClick={() => { setShowForm(!showForm); setEditing(null); setForm(emptyForm); }}>
            {showForm ? "✕ Cancel" : "+ Add Appointment"}
          </button>
        </div>

        {msg.text && <div style={msg.type === "success" ? styles.success : styles.error}>{msg.text}</div>}

        {showForm && (
          <div style={styles.formCard}>
            <h3 style={styles.formTitle}>{editing ? "Edit Appointment" : "New Appointment"}</h3>
            <form onSubmit={handleSubmit}>
              <div style={styles.row}>
                <div><label style={styles.label}>Title *</label><input name="title" value={form.title} onChange={handleChange} style={styles.input} placeholder="Follicle scan" required /></div>
                <div><label style={styles.label}>Doctor Name *</label><input name="doctorName" value={form.doctorName} onChange={handleChange} style={styles.input} placeholder="Dr. Sharma" required /></div>
              </div>
              <div style={styles.row}>
                <div><label style={styles.label}>Date *</label><input name="date" type="date" value={form.date} onChange={handleChange} style={styles.input} required /></div>
                <div><label style={styles.label}>Time *</label><input name="time" type="time" value={form.time} onChange={handleChange} style={styles.input} required /></div>
              </div>
              <div style={styles.row}>
                <div><label style={styles.label}>Status</label><select name="status" value={form.status} onChange={handleChange} style={styles.input}><option>Upcoming</option><option>Completed</option><option>Cancelled</option></select></div>
                <div><label style={styles.label}>Notes</label><input name="notes" value={form.notes} onChange={handleChange} style={styles.input} placeholder="Carry previous reports" /></div>
              </div>
              <button type="submit" style={styles.saveBtn}>{editing ? "Update" : "Save"} Appointment</button>
            </form>
          </div>
        )}

        {loading ? <p style={styles.loadText}>Loading...</p> : appointments.length === 0 ? (
          <div style={styles.empty}>No appointments yet. Add your first one!</div>
        ) : (
          <div style={styles.list}>
            {appointments.map((a) => {
              const [bg, fg] = STATUS_COLORS[a.status] || ["#f3f4f6","#374151"];
              return (
                <div key={a._id} style={styles.apptCard}>
                  <div style={styles.apptTop}>
                    <div>
                      <div style={styles.apptTitle}>{a.title}</div>
                      <div style={styles.apptSub}>Dr. {a.doctorName} · {a.date} at {a.time}</div>
                      {a.notes && <div style={styles.apptNotes}>📝 {a.notes}</div>}
                    </div>
                    <span style={{ ...styles.badge, background: bg, color: fg }}>{a.status}</span>
                  </div>
                  <div style={styles.apptActions}>
                    <select value={a.status} onChange={(e) => handleStatusChange(a._id, e.target.value)} style={styles.statusSelect}>
                      <option>Upcoming</option><option>Completed</option><option>Cancelled</option>
                    </select>
                    <button style={styles.editBtn} onClick={() => handleEdit(a)}>Edit</button>
                    <button style={styles.deleteBtn} onClick={() => handleDelete(a._id)}>Delete</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  page: { minHeight: "100vh", background: "#f8f5ff" },
  container: { maxWidth: "900px", margin: "0 auto", padding: "28px 20px" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" },
  title: { color: "#1f2937", fontSize: "1.5rem", fontWeight: 700, margin: 0 },
  addBtn: { padding: "9px 18px", background: "#7c3aed", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: 600, fontSize: "0.9rem" },
  success: { background: "#d1fae5", color: "#065f46", padding: "10px 14px", borderRadius: "8px", marginBottom: "16px", fontSize: "0.875rem" },
  error: { background: "#fff0f0", color: "#c0392b", padding: "10px 14px", borderRadius: "8px", marginBottom: "16px", fontSize: "0.875rem" },
  formCard: { background: "#fff", borderRadius: "12px", padding: "24px", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", marginBottom: "24px" },
  formTitle: { margin: "0 0 16px", color: "#7c3aed", fontSize: "1rem", fontWeight: 600 },
  row: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "12px" },
  label: { display: "block", marginBottom: "5px", color: "#444", fontSize: "0.85rem", fontWeight: 500 },
  input: { width: "100%", padding: "9px 11px", border: "1px solid #e0d6f5", borderRadius: "7px", fontSize: "0.875rem", boxSizing: "border-box" },
  saveBtn: { marginTop: "8px", padding: "10px 24px", background: "#7c3aed", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: 600 },
  loadText: { color: "#7c3aed" },
  empty: { textAlign: "center", color: "#9ca3af", padding: "48px", background: "#fff", borderRadius: "12px" },
  list: { display: "flex", flexDirection: "column", gap: "14px" },
  apptCard: { background: "#fff", borderRadius: "12px", padding: "18px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  apptTop: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" },
  apptTitle: { fontWeight: 600, color: "#1f2937", fontSize: "1rem" },
  apptSub: { color: "#6b7280", fontSize: "0.85rem", marginTop: "3px" },
  apptNotes: { color: "#9ca3af", fontSize: "0.8rem", marginTop: "4px" },
  badge: { padding: "3px 11px", borderRadius: "20px", fontSize: "0.78rem", fontWeight: 600, whiteSpace: "nowrap" },
  apptActions: { display: "flex", gap: "8px", alignItems: "center" },
  statusSelect: { padding: "6px 10px", border: "1px solid #e0d6f5", borderRadius: "7px", fontSize: "0.8rem", cursor: "pointer" },
  editBtn: { padding: "6px 14px", background: "#ede9fe", color: "#7c3aed", border: "none", borderRadius: "7px", cursor: "pointer", fontWeight: 600, fontSize: "0.8rem" },
  deleteBtn: { padding: "6px 14px", background: "#fee2e2", color: "#991b1b", border: "none", borderRadius: "7px", cursor: "pointer", fontWeight: 600, fontSize: "0.8rem" },
};

export default Appointments;
