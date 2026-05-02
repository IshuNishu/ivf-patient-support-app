import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";
import { getDashboardSummary } from "../services/api";

const STAGES = ["Consultation","Tests","Stimulation","Egg Retrieval","Embryo Transfer","Pregnancy Test","Follow-up"];

const Dashboard = () => {
  const navigate = useNavigate();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await getDashboardSummary();
        setSummary(data.summary);
      } catch (err) {
        setError("Failed to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  if (loading) return <div style={styles.loading}><Navbar /><div style={styles.center}>Loading dashboard...</div></div>;

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.welcome}>
          <h2 style={styles.welcomeTitle}>
            Welcome back, {summary?.patient?.name?.split(" ")[0] || "Patient"} 👋
          </h2>
          <p style={styles.welcomeSub}>Here's your treatment overview for today.</p>
        </div>

        {error && <div style={styles.error}>{error}</div>}

        <div style={styles.grid}>
          <DashboardCard title="Patient Summary" icon="👤" color="#7c3aed">
            <p style={styles.cardText}><b>Stage:</b> {summary?.patient?.treatmentStage || "Consultation"}</p>
            <p style={styles.cardText}><b>Doctor:</b> {summary?.patient?.doctorName || "Not set"}</p>
            <p style={styles.cardText}><b>Clinic:</b> {summary?.patient?.clinicName || "Not set"}</p>
          </DashboardCard>

          <DashboardCard title="Next Appointment" icon="📅" color="#0ea5e9">
            {summary?.nextAppointment ? (
              <>
                <p style={styles.cardText}><b>{summary.nextAppointment.title}</b></p>
                <p style={styles.cardText}>Dr. {summary.nextAppointment.doctorName}</p>
                <p style={styles.cardText}>{summary.nextAppointment.date} at {summary.nextAppointment.time}</p>
                <span style={{ ...styles.badge, background: "#e0f2fe", color: "#0369a1" }}>
                  {summary.nextAppointment.status}
                </span>
              </>
            ) : (
              <p style={styles.empty}>No upcoming appointments.<br />
                <span style={styles.addLink} onClick={() => navigate("/appointments")}>+ Add appointment</span>
              </p>
            )}
          </DashboardCard>

          <DashboardCard title="Today's Medication" icon="💊" color="#10b981">
            {summary?.todayMedication ? (
              <>
                <p style={styles.cardText}><b>{summary.todayMedication.medicineName}</b></p>
                <p style={styles.cardText}>{summary.todayMedication.dosage} · {summary.todayMedication.time}</p>
                <p style={styles.cardText}>{summary.todayMedication.instructions}</p>
                <span style={{ ...styles.badge, background: "#d1fae5", color: "#065f46" }}>
                  {summary.todayMedication.status}
                </span>
              </>
            ) : (
              <p style={styles.empty}>No pending medications.<br />
                <span style={styles.addLink} onClick={() => navigate("/medications")}>+ Add medication</span>
              </p>
            )}
          </DashboardCard>

          <DashboardCard title="Treatment Progress" icon="📈" color="#f59e0b">
            <p style={styles.cardText}><b>Current Stage:</b> {summary?.patient?.treatmentStage || "Consultation"}</p>
            <div style={styles.progressBar}>
              <div style={{ ...styles.progressFill, width: `${summary?.patient?.stageProgress || 14}%` }} />
            </div>
            <p style={styles.progressLabel}>{summary?.patient?.stageProgress || 14}% complete</p>
            <div style={styles.stageList}>
              {STAGES.map((s, i) => (
                <span key={s} style={{
                  ...styles.stageChip,
                  background: s === summary?.patient?.treatmentStage ? "#fef3c7" : "#f3f4f6",
                  color: s === summary?.patient?.treatmentStage ? "#92400e" : "#6b7280",
                  fontWeight: s === summary?.patient?.treatmentStage ? 700 : 400,
                }}>{s}</span>
              ))}
            </div>
          </DashboardCard>
        </div>

        <div style={styles.quickNav}>
          <h3 style={styles.quickTitle}>Quick Access</h3>
          <div style={styles.quickGrid}>
            {[
              { label: "Profile", icon: "👤", path: "/profile", color: "#7c3aed" },
              { label: "Appointments", icon: "📅", path: "/appointments", color: "#0ea5e9" },
              { label: "Medications", icon: "💊", path: "/medications", color: "#10b981" },
              { label: "Notes", icon: "📝", path: "/notes", color: "#f59e0b" },
              { label: "Resources", icon: "📚", path: "/resources", color: "#ef4444" },
            ].map((q) => (
              <button
                key={q.path}
                onClick={() => navigate(q.path)}
                style={{ ...styles.quickBtn, borderColor: q.color, color: q.color }}
              >
                <span style={{ fontSize: "1.5rem" }}>{q.icon}</span>
                <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>{q.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { minHeight: "100vh", background: "#f8f5ff" },
  loading: { minHeight: "100vh", background: "#f8f5ff" },
  center: { display: "flex", justifyContent: "center", alignItems: "center", height: "60vh", color: "#7c3aed", fontSize: "1.1rem" },
  container: { maxWidth: "1100px", margin: "0 auto", padding: "28px 20px" },
  welcome: { marginBottom: "24px" },
  welcomeTitle: { margin: "0 0 6px", color: "#1f2937", fontSize: "1.6rem", fontWeight: 700 },
  welcomeSub: { margin: 0, color: "#6b7280", fontSize: "0.95rem" },
  error: { background: "#fff0f0", color: "#c0392b", padding: "12px 16px", borderRadius: "8px", marginBottom: "20px" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px", marginBottom: "28px" },
  cardText: { margin: "4px 0", color: "#374151", fontSize: "0.9rem" },
  badge: { display: "inline-block", padding: "3px 10px", borderRadius: "20px", fontSize: "0.78rem", fontWeight: 600 },
  empty: { color: "#9ca3af", fontSize: "0.875rem", lineHeight: "1.8" },
  addLink: { color: "#7c3aed", cursor: "pointer", fontWeight: 600 },
  progressBar: { height: "8px", background: "#e5e7eb", borderRadius: "4px", margin: "10px 0 4px" },
  progressFill: { height: "100%", background: "#f59e0b", borderRadius: "4px", transition: "width 0.5s" },
  progressLabel: { color: "#6b7280", fontSize: "0.8rem", margin: "0 0 10px" },
  stageList: { display: "flex", flexWrap: "wrap", gap: "6px" },
  stageChip: { padding: "3px 9px", borderRadius: "12px", fontSize: "0.75rem" },
  quickNav: { background: "#fff", borderRadius: "12px", padding: "20px", boxShadow: "0 2px 12px rgba(0,0,0,0.07)" },
  quickTitle: { margin: "0 0 16px", color: "#374151", fontSize: "1rem", fontWeight: 600 },
  quickGrid: { display: "flex", gap: "12px", flexWrap: "wrap" },
  quickBtn: { display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", padding: "14px 20px", border: "2px solid", borderRadius: "12px", background: "#fff", cursor: "pointer", minWidth: "80px" },
};

export default Dashboard;
