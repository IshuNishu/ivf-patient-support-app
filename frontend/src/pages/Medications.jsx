import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { getMedications, createMedication, updateMedicationStatus, deleteMedication } from "../services/api";

const STATUS_COLORS = { Pending: ["#fef3c7","#92400e"], Taken: ["#d1fae5","#065f46"], Missed: ["#fee2e2","#991b1b"] };
const emptyForm = { medicineName: "", dosage: "", time: "", instructions: "" };

const Medications = () => {
  const [meds, setMeds] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [showForm, setShowForm] = useState(false);

  const load = async () => {
    try { const { data } = await getMedications(); setMeds(data.medications); }
    catch { setMsg({ type: "error", text: "Failed to load medications." }); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createMedication(form);
      setMsg({ type: "success", text: "Medication added!" });
      setForm(emptyForm); setShowForm(false); load();
    } catch (err) {
      setMsg({ type: "error", text: err.response?.data?.message || "Failed to add." });
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try { await updateMedicationStatus(id, status); load(); }
    catch { setMsg({ type: "error", text: "Status update failed." }); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this medication?")) return;
    try { await deleteMedication(id); setMsg({ type: "success", text: "Deleted." }); load(); }
    catch { setMsg({ type: "error", text: "Delete failed." }); }
  };

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.title}>Medication Reminders</h2>
          <button style={styles.addBtn} onClick={() => { setShowForm(!showForm); setForm(emptyForm); }}>
            {showForm ? "✕ Cancel" : "+ Add Medication"}
          </button>
        </div>

        {msg.text && <div style={msg.type === "success" ? styles.success : styles.error}>{msg.text}</div>}

        {showForm && (
          <div style={styles.formCard}>
            <h3 style={styles.formTitle}>New Medication Reminder</h3>
            <form onSubmit={handleSubmit}>
              <div style={styles.row}>
                <div><label style={styles.label}>Medicine Name *</label><input name="medicineName" value={form.medicineName} onChange={handleChange} style={styles.input} placeholder="Demo Medicine" required /></div>
                <div><label style={styles.label}>Dosage *</label><input name="dosage" value={form.dosage} onChange={handleChange} style={styles.input} placeholder="1 tablet" required /></div>
              </div>
              <div style={styles.row}>
                <div><label style={styles.label}>Time *</label><input name="time" type="time" value={form.time} onChange={handleChange} style={styles.input} required /></div>
                <div><label style={styles.label}>Instructions</label><input name="instructions" value={form.instructions} onChange={handleChange} style={styles.input} placeholder="Take after breakfast" /></div>
              </div>
              <button type="submit" style={styles.saveBtn}>Add Medication</button>
            </form>
          </div>
        )}

        {loading ? <p style={styles.loadText}>Loading...</p> : meds.length === 0 ? (
          <div style={styles.empty}>No medication reminders. Add one above!</div>
        ) : (
          <div style={styles.grid}>
            {meds.map((m) => {
              const [bg, fg] = STATUS_COLORS[m.status] || ["#f3f4f6","#374151"];
              return (
                <div key={m._id} style={styles.medCard}>
                  <div style={styles.medTop}>
                    <span style={{ fontSize: "1.6rem" }}>💊</span>
                    <span style={{ ...styles.badge, background: bg, color: fg }}>{m.status}</span>
                  </div>
                  <div style={styles.medName}>{m.medicineName}</div>
                  <div style={styles.medDetail}>{m.dosage} · {m.time}</div>
                  {m.instructions && <div style={styles.medInstr}>{m.instructions}</div>}
                  <div style={styles.medActions}>
                    <button style={{ ...styles.actionBtn, background: "#d1fae5", color: "#065f46" }} onClick={() => handleStatusUpdate(m._id, "Taken")}>✓ Taken</button>
                    <button style={{ ...styles.actionBtn, background: "#fee2e2", color: "#991b1b" }} onClick={() => handleStatusUpdate(m._id, "Missed")}>✗ Missed</button>
                    <button style={{ ...styles.actionBtn, background: "#fef3c7", color: "#92400e" }} onClick={() => handleStatusUpdate(m._id, "Pending")}>↺ Pending</button>
                    <button style={{ ...styles.deleteBtn }} onClick={() => handleDelete(m._id)}>Delete</button>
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
  container: { maxWidth: "1000px", margin: "0 auto", padding: "28px 20px" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" },
  title: { color: "#1f2937", fontSize: "1.5rem", fontWeight: 700, margin: 0 },
  addBtn: { padding: "9px 18px", background: "#10b981", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: 600, fontSize: "0.9rem" },
  success: { background: "#d1fae5", color: "#065f46", padding: "10px 14px", borderRadius: "8px", marginBottom: "16px", fontSize: "0.875rem" },
  error: { background: "#fff0f0", color: "#c0392b", padding: "10px 14px", borderRadius: "8px", marginBottom: "16px", fontSize: "0.875rem" },
  formCard: { background: "#fff", borderRadius: "12px", padding: "24px", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", marginBottom: "24px" },
  formTitle: { margin: "0 0 16px", color: "#10b981", fontSize: "1rem", fontWeight: 600 },
  row: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "12px" },
  label: { display: "block", marginBottom: "5px", color: "#444", fontSize: "0.85rem", fontWeight: 500 },
  input: { width: "100%", padding: "9px 11px", border: "1px solid #d1fae5", borderRadius: "7px", fontSize: "0.875rem", boxSizing: "border-box" },
  saveBtn: { padding: "10px 24px", background: "#10b981", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: 600 },
  loadText: { color: "#10b981" },
  empty: { textAlign: "center", color: "#9ca3af", padding: "48px", background: "#fff", borderRadius: "12px" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "16px" },
  medCard: { background: "#fff", borderRadius: "12px", padding: "18px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  medTop: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" },
  badge: { padding: "3px 10px", borderRadius: "20px", fontSize: "0.75rem", fontWeight: 600 },
  medName: { fontWeight: 700, color: "#1f2937", fontSize: "1rem", marginBottom: "4px" },
  medDetail: { color: "#6b7280", fontSize: "0.85rem" },
  medInstr: { color: "#9ca3af", fontSize: "0.8rem", marginTop: "4px", fontStyle: "italic" },
  medActions: { display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "14px" },
  actionBtn: { padding: "5px 10px", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "0.75rem", fontWeight: 600 },
  deleteBtn: { padding: "5px 10px", background: "#f3f4f6", color: "#6b7280", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "0.75rem", fontWeight: 600, marginLeft: "auto" },
};

export default Medications;
