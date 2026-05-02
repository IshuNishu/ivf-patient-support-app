import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { getNotes, createNote, deleteNote } from "../services/api";

const CATEGORY_COLORS = { General: "#7c3aed", Medicine: "#10b981", Appointment: "#0ea5e9", Treatment: "#f59e0b" };

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({ content: "", category: "General" });
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState({ type: "", text: "" });

  const load = async () => {
    try { const { data } = await getNotes(); setNotes(data.notes); }
    catch { setMsg({ type: "error", text: "Failed to load notes." }); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.content.trim()) return;
    try {
      await createNote(form);
      setMsg({ type: "success", text: "Note saved!" });
      setForm({ content: "", category: "General" }); load();
    } catch (err) {
      setMsg({ type: "error", text: err.response?.data?.message || "Failed to save." });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this note?")) return;
    try { await deleteNote(id); load(); }
    catch { setMsg({ type: "error", text: "Delete failed." }); }
  };

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.container}>
        <h2 style={styles.title}>Notes & Questions for Doctor</h2>

        {msg.text && <div style={msg.type === "success" ? styles.success : styles.error}>{msg.text}</div>}

        <div style={styles.formCard}>
          <h3 style={styles.formTitle}>📝 Add Note or Question</h3>
          <form onSubmit={handleSubmit}>
            <label style={styles.label}>Category</label>
            <div style={styles.catRow}>
              {["General","Medicine","Appointment","Treatment"].map(c => (
                <button key={c} type="button" onClick={() => setForm({ ...form, category: c })}
                  style={{ ...styles.catBtn, background: form.category === c ? CATEGORY_COLORS[c] : "#f3f4f6", color: form.category === c ? "#fff" : "#6b7280" }}>
                  {c}
                </button>
              ))}
            </div>
            <label style={styles.label}>Your note or question</label>
            <textarea name="content" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })}
              style={styles.textarea} placeholder="e.g. What should I eat during stimulation phase?" rows={3} required />
            <button type="submit" style={styles.saveBtn}>Save Note</button>
          </form>
        </div>

        {loading ? <p style={styles.loadText}>Loading...</p> : notes.length === 0 ? (
          <div style={styles.empty}>No notes yet. Add your first note or question above!</div>
        ) : (
          <div style={styles.list}>
            {notes.map((n) => (
              <div key={n._id} style={styles.noteCard}>
                <div style={styles.noteTop}>
                  <span style={{ ...styles.catTag, background: CATEGORY_COLORS[n.category] + "22", color: CATEGORY_COLORS[n.category] }}>
                    {n.category}
                  </span>
                  <span style={styles.noteDate}>{new Date(n.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                </div>
                <p style={styles.noteContent}>{n.content}</p>
                <div style={styles.noteActions}>
                  <button style={styles.deleteBtn} onClick={() => handleDelete(n._id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  page: { minHeight: "100vh", background: "#f8f5ff" },
  container: { maxWidth: "780px", margin: "0 auto", padding: "28px 20px" },
  title: { color: "#1f2937", fontSize: "1.5rem", fontWeight: 700, marginBottom: "20px" },
  success: { background: "#d1fae5", color: "#065f46", padding: "10px 14px", borderRadius: "8px", marginBottom: "16px", fontSize: "0.875rem" },
  error: { background: "#fff0f0", color: "#c0392b", padding: "10px 14px", borderRadius: "8px", marginBottom: "16px", fontSize: "0.875rem" },
  formCard: { background: "#fff", borderRadius: "12px", padding: "24px", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", marginBottom: "24px" },
  formTitle: { margin: "0 0 16px", color: "#7c3aed", fontSize: "1rem", fontWeight: 600 },
  label: { display: "block", marginBottom: "8px", color: "#444", fontSize: "0.875rem", fontWeight: 500, marginTop: "12px" },
  catRow: { display: "flex", gap: "8px", flexWrap: "wrap" },
  catBtn: { padding: "6px 14px", border: "none", borderRadius: "20px", cursor: "pointer", fontSize: "0.85rem", fontWeight: 600 },
  textarea: { width: "100%", padding: "10px 12px", border: "1px solid #e0d6f5", borderRadius: "8px", fontSize: "0.9rem", boxSizing: "border-box", resize: "vertical" },
  saveBtn: { marginTop: "12px", padding: "10px 24px", background: "#7c3aed", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: 600 },
  loadText: { color: "#7c3aed" },
  empty: { textAlign: "center", color: "#9ca3af", padding: "48px", background: "#fff", borderRadius: "12px" },
  list: { display: "flex", flexDirection: "column", gap: "12px" },
  noteCard: { background: "#fff", borderRadius: "12px", padding: "18px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  noteTop: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" },
  catTag: { padding: "3px 12px", borderRadius: "20px", fontSize: "0.78rem", fontWeight: 600 },
  noteDate: { color: "#9ca3af", fontSize: "0.8rem" },
  noteContent: { color: "#374151", fontSize: "0.95rem", margin: "0 0 12px", lineHeight: "1.6" },
  noteActions: { display: "flex", justifyContent: "flex-end" },
  deleteBtn: { padding: "5px 14px", background: "#fee2e2", color: "#991b1b", border: "none", borderRadius: "7px", cursor: "pointer", fontSize: "0.8rem", fontWeight: 600 },
};

export default Notes;
