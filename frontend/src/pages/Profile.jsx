import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { getProfile, updateProfile } from "../services/api";

const STAGES = ["Consultation","Tests","Stimulation","Egg Retrieval","Embryo Transfer","Pregnancy Test","Follow-up"];

const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [form, setForm] = useState({ age: "", treatmentStage: "Consultation", doctorName: "", clinicName: "", emergencyContact: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState({ type: "", text: "" });

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await getProfile();
        if (data.profile) {
          const p = data.profile;
          setForm({ age: p.age || "", treatmentStage: p.treatmentStage || "Consultation", doctorName: p.doctorName || "", clinicName: p.clinicName || "", emergencyContact: p.emergencyContact || "" });
        }
      } catch (err) {
        if (err.response?.status !== 404) setMsg({ type: "error", text: "Could not load profile." });
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg({ type: "", text: "" });
    try {
      await updateProfile(form);
      setMsg({ type: "success", text: "Profile saved successfully!" });
    } catch (err) {
      setMsg({ type: "error", text: err.response?.data?.message || "Save failed." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.container}>
        <h2 style={styles.title}>Patient Profile</h2>
        {loading ? <p style={styles.loadText}>Loading...</p> : (
          <div style={styles.card}>
            <div style={styles.userInfo}>
              <div style={styles.avatar}>{user.name?.[0] || "P"}</div>
              <div>
                <div style={styles.userName}>{user.name}</div>
                <div style={styles.userEmail}>{user.email}</div>
              </div>
            </div>
            {msg.text && <div style={msg.type === "success" ? styles.success : styles.error}>{msg.text}</div>}
            <form onSubmit={handleSubmit}>
              <div style={styles.row}>
                <div style={styles.field}>
                  <label style={styles.label}>Age</label>
                  <input name="age" type="number" value={form.age} onChange={handleChange} min="0" style={styles.input} placeholder="e.g. 30" />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Treatment Stage</label>
                  <select name="treatmentStage" value={form.treatmentStage} onChange={handleChange} style={styles.input}>
                    {STAGES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div style={styles.row}>
                <div style={styles.field}>
                  <label style={styles.label}>Doctor Name</label>
                  <input name="doctorName" value={form.doctorName} onChange={handleChange} style={styles.input} placeholder="Dr. Sharma" />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Clinic Name</label>
                  <input name="clinicName" value={form.clinicName} onChange={handleChange} style={styles.input} placeholder="Hope Fertility Clinic" />
                </div>
              </div>
              <label style={styles.label}>Emergency Contact</label>
              <input name="emergencyContact" value={form.emergencyContact} onChange={handleChange} style={styles.input} placeholder="Name / Phone number" />
              <button type="submit" style={styles.btn} disabled={saving}>{saving ? "Saving..." : "Save Profile"}</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  page: { minHeight: "100vh", background: "#f8f5ff" },
  container: { maxWidth: "700px", margin: "0 auto", padding: "28px 20px" },
  title: { color: "#1f2937", fontSize: "1.5rem", fontWeight: 700, marginBottom: "20px" },
  loadText: { color: "#7c3aed" },
  card: { background: "#fff", borderRadius: "12px", padding: "28px", boxShadow: "0 2px 12px rgba(0,0,0,0.07)" },
  userInfo: { display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px", paddingBottom: "20px", borderBottom: "1px solid #f0eaf8" },
  avatar: { width: "52px", height: "52px", borderRadius: "50%", background: "#7c3aed", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem", fontWeight: 700 },
  userName: { fontWeight: 700, fontSize: "1.1rem", color: "#1f2937" },
  userEmail: { color: "#6b7280", fontSize: "0.875rem" },
  success: { background: "#d1fae5", color: "#065f46", padding: "10px 14px", borderRadius: "8px", marginBottom: "16px", fontSize: "0.875rem" },
  error: { background: "#fff0f0", color: "#c0392b", padding: "10px 14px", borderRadius: "8px", marginBottom: "16px", fontSize: "0.875rem" },
  row: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" },
  field: { marginBottom: "0" },
  label: { display: "block", marginBottom: "6px", color: "#444", fontSize: "0.875rem", fontWeight: 500, marginTop: "14px" },
  input: { width: "100%", padding: "10px 12px", border: "1px solid #e0d6f5", borderRadius: "8px", fontSize: "0.9rem", boxSizing: "border-box" },
  btn: { marginTop: "20px", padding: "11px 28px", background: "#7c3aed", color: "#fff", border: "none", borderRadius: "8px", fontSize: "0.95rem", fontWeight: 600, cursor: "pointer" },
};

export default Profile;
