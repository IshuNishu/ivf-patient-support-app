import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signup } from "../services/api";

const Signup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", mobile: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) {
      return setError("Password must be at least 6 characters");
    }
    setLoading(true);
    try {
      const { data } = await signup(form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logo}>🌸</div>
        <h1 style={styles.title}>Create Account</h1>
        <p style={styles.subtitle}>Join IVF Patient Support</p>
        {error && <div style={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit}>
          {[
            { name: "name", label: "Full Name", type: "text", placeholder: "Demo Patient" },
            { name: "email", label: "Email Address", type: "email", placeholder: "patient@example.com" },
            { name: "mobile", label: "Mobile Number", type: "tel", placeholder: "9876543210" },
            { name: "password", label: "Password (min 6 chars)", type: "password", placeholder: "Enter password" },
          ].map((f) => (
            <div key={f.name}>
              <label style={styles.label}>{f.label}</label>
              <input
                name={f.name}
                type={f.type}
                value={form[f.name]}
                onChange={handleChange}
                placeholder={f.placeholder}
                style={styles.input}
                required
              />
            </div>
          ))}
          <button type="submit" style={styles.btn} disabled={loading}>
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>
        <p style={styles.footer}>
          Already have an account? <Link to="/login" style={styles.link}>Sign in</Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  page: { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f5f0ff" },
  card: { background: "#fff", borderRadius: "16px", padding: "40px 36px", width: "100%", maxWidth: "420px", boxShadow: "0 8px 32px rgba(124,58,237,0.1)" },
  logo: { textAlign: "center", fontSize: "2.5rem", marginBottom: "8px" },
  title: { textAlign: "center", color: "#7c3aed", margin: "0 0 4px", fontSize: "1.5rem", fontWeight: 700 },
  subtitle: { textAlign: "center", color: "#888", margin: "0 0 24px", fontSize: "0.9rem" },
  label: { display: "block", marginBottom: "6px", color: "#444", fontSize: "0.875rem", fontWeight: 500 },
  input: { width: "100%", padding: "10px 12px", border: "1px solid #e0d6f5", borderRadius: "8px", fontSize: "0.9rem", marginBottom: "14px", boxSizing: "border-box" },
  btn: { width: "100%", padding: "12px", background: "#7c3aed", color: "#fff", border: "none", borderRadius: "8px", fontSize: "1rem", fontWeight: 600, cursor: "pointer", marginTop: "4px" },
  error: { background: "#fff0f0", color: "#c0392b", padding: "10px 14px", borderRadius: "8px", marginBottom: "16px", fontSize: "0.875rem" },
  footer: { textAlign: "center", marginTop: "20px", color: "#666", fontSize: "0.875rem" },
  link: { color: "#7c3aed", fontWeight: 600 },
};

export default Signup;
