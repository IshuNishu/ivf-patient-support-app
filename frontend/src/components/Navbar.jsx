import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const navLinks = [
    { path: "/dashboard", label: "Dashboard" },
    { path: "/profile", label: "Profile" },
    { path: "/appointments", label: "Appointments" },
    { path: "/medications", label: "Medications" },
    { path: "/notes", label: "Notes" },
    { path: "/resources", label: "Resources" },
  ];

  return (
    <nav style={styles.nav}>
      <div style={styles.brand}>🌸 IVF Support</div>
      <div style={styles.links}>
        {navLinks.map((l) => (
          <Link
            key={l.path}
            to={l.path}
            style={{
              ...styles.link,
              ...(location.pathname === l.path ? styles.activeLink : {}),
            }}
          >
            {l.label}
          </Link>
        ))}
      </div>
      <div style={styles.user}>
        <span style={styles.userName}>Hi, {user.name?.split(" ")[0] || "Patient"}</span>
        <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 24px",
    height: "60px",
    background: "#fff",
    borderBottom: "1px solid #e8e0f0",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
    flexWrap: "wrap",
    gap: "8px",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  brand: { fontWeight: 700, fontSize: "1.2rem", color: "#7c3aed" },
  links: { display: "flex", gap: "4px", flexWrap: "wrap" },
  link: {
    textDecoration: "none",
    padding: "6px 12px",
    borderRadius: "6px",
    color: "#555",
    fontSize: "0.875rem",
    fontWeight: 500,
  },
  activeLink: { background: "#f3e8ff", color: "#7c3aed" },
  user: { display: "flex", alignItems: "center", gap: "12px" },
  userName: { fontSize: "0.875rem", color: "#555", fontWeight: 500 },
  logoutBtn: {
    padding: "6px 14px",
    border: "1px solid #7c3aed",
    borderRadius: "6px",
    background: "transparent",
    color: "#7c3aed",
    cursor: "pointer",
    fontSize: "0.875rem",
    fontWeight: 500,
  },
};

export default Navbar;
