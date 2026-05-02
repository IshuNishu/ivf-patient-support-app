import axios from "axios";

const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

// Auth
export const signup = (data) => api.post("/auth/signup", data);
export const login = (data) => api.post("/auth/login", data);

// Dashboard
export const getDashboardSummary = () => api.get("/dashboard/summary");

// Profile
export const getProfile = () => api.get("/profile");
export const createProfile = (data) => api.post("/profile", data);
export const updateProfile = (data) => api.put("/profile", data);

// Appointments
export const getAppointments = () => api.get("/appointments");
export const createAppointment = (data) => api.post("/appointments", data);
export const updateAppointment = (id, data) => api.put(`/appointments/${id}`, data);
export const deleteAppointment = (id) => api.delete(`/appointments/${id}`);

// Medications
export const getMedications = () => api.get("/medications");
export const createMedication = (data) => api.post("/medications", data);
export const updateMedicationStatus = (id, status) => api.patch(`/medications/${id}/status`, { status });
export const deleteMedication = (id) => api.delete(`/medications/${id}`);

// Notes
export const getNotes = () => api.get("/notes");
export const createNote = (data) => api.post("/notes", data);
export const deleteNote = (id) => api.delete(`/notes/${id}`);

export default api;
