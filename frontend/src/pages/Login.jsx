import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../services/api";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await login(form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logo}>🌸</div>
        <h1 style={styles.title}>IVF Patient Support</h1>
        <p style={styles.subtitle}>Sign in to your account</p>
        {error && <div style={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Email Address</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="patient@example.com"
            style={styles.input}
            required
          />
          <label style={styles.label}>Password</label>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter your password"
            style={styles.input}
            required
          />
          <button type="submit" style={styles.btn} disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
        <p style={styles.footer}>
          Don't have an account? <Link to="/signup" style={styles.link}>Sign up</Link>
        </p>
        <div style={styles.demoBox}>
          <strong>Demo credentials:</strong><br />
          Email: demo@ivf.com &nbsp;|&nbsp; Password: demo123
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f5f0ff" },
  card: { background: "#fff", borderRadius: "16px", padding: "40px 36px", width: "100%", maxWidth: "400px", boxShadow: "0 8px 32px rgba(124,58,237,0.1)" },
  logo: { textAlign: "center", fontSize: "2.5rem", marginBottom: "8px" },
  title: { textAlign: "center", color: "#7c3aed", margin: "0 0 4px", fontSize: "1.5rem", fontWeight: 700 },
  subtitle: { textAlign: "center", color: "#888", margin: "0 0 24px", fontSize: "0.9rem" },
  label: { display: "block", marginBottom: "6px", color: "#444", fontSize: "0.875rem", fontWeight: 500 },
  input: { width: "100%", padding: "10px 12px", border: "1px solid #e0d6f5", borderRadius: "8px", fontSize: "0.9rem", marginBottom: "16px", boxSizing: "border-box", outline: "none" },
  btn: { width: "100%", padding: "12px", background: "#7c3aed", color: "#fff", border: "none", borderRadius: "8px", fontSize: "1rem", fontWeight: 600, cursor: "pointer", marginTop: "4px" },
  error: { background: "#fff0f0", color: "#c0392b", padding: "10px 14px", borderRadius: "8px", marginBottom: "16px", fontSize: "0.875rem" },
  footer: { textAlign: "center", marginTop: "20px", color: "#666", fontSize: "0.875rem" },
  link: { color: "#7c3aed", fontWeight: 600 },
  demoBox: { marginTop: "16px", background: "#f3e8ff", padding: "10px 14px", borderRadius: "8px", fontSize: "0.8rem", color: "#5b21b6", lineHeight: "1.6" },
};

export default Login;
