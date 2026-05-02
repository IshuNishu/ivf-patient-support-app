import React from "react";

const DashboardCard = ({ title, icon, children, color = "#7c3aed" }) => (
  <div style={{ ...styles.card, borderTop: `4px solid ${color}` }}>
    <div style={styles.header}>
      <span style={{ fontSize: "1.4rem" }}>{icon}</span>
      <h3 style={{ ...styles.title, color }}>{title}</h3>
    </div>
    <div>{children}</div>
  </div>
);

const styles = {
  card: {
    background: "#fff",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
  },
  header: { display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" },
  title: { margin: 0, fontSize: "1rem", fontWeight: 600 },
};

export default DashboardCard;
