# 🌸 IVF Patient Support Web App

A full-stack mini web application for IVF patient support. Built as part of a Full-Stack Development Intern assessment for Quantae Technology.

> ⚠️ **Disclaimer:** This application is built for demo/assessment purposes only and does not provide real medical advice. All data is dummy data. Do not use or store real patient information.

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router v6, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose ODM) |
| Auth | JWT (JSON Web Tokens) + bcryptjs |
| Styling | Inline CSS (React) |

---

## 📁 Folder Structure

```
ivf-patient-support-app/
├── backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/        # authController, profileController, ...
│   │   ├── middleware/         # authMiddleware, errorMiddleware
│   │   ├── models/             # User, PatientProfile, Appointment, Medication, Note
│   │   ├── routes/             # authRoutes, profileRoutes, ...
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── public/index.html
│   ├── src/
│   │   ├── components/         # Navbar, DashboardCard, ProtectedRoute
│   │   ├── pages/              # Login, Signup, Dashboard, Profile, Appointments, Medications, Notes, Resources
│   │   ├── services/api.js     # All Axios API calls
│   │   ├── App.jsx
│   │   └── index.js
│   └── package.json
├── postman_collection.json
└── README.md
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js (v16 or above)
- MongoDB (local or MongoDB Atlas)
- npm

---

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/ivf-patient-support-app.git
cd ivf-patient-support-app
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `.env` from the example:

```bash
cp .env.example .env
```

Edit `.env` with your values:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ivf_support_db
JWT_SECRET=your_super_secret_key_here
NODE_ENV=development
```

Start the backend:

```bash
npm run dev      # development (nodemon)
# or
npm start        # production
```

Backend will run at: `http://localhost:5000`

Test it: `GET http://localhost:5000/api/health`

---

### 3. Frontend Setup

```bash
cd ../frontend
npm install
npm start
```

Frontend will run at: `http://localhost:3000`

> The `package.json` includes `"proxy": "http://localhost:5000"` so API calls work seamlessly in development.

---

## 🔐 Environment Variables

| Variable | Description | Example |
|---|---|---|
| `PORT` | Backend server port | `5000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/ivf_support_db` |
| `JWT_SECRET` | Secret key for JWT signing | `your_secret_key` |
| `NODE_ENV` | Environment | `development` |

---

## 🧪 Demo Credentials

After signup, use any credentials you registered with.

**Or register a new account** with:
- Name: `Demo Patient`
- Email: `demo@ivf.com`
- Mobile: `9876543210`
- Password: `demo123`

---

## 📡 API Routes

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/health` | Public | Health check |
| POST | `/api/auth/signup` | Public | Create account |
| POST | `/api/auth/login` | Public | Login, get JWT |
| GET | `/api/profile` | Protected | Get patient profile |
| POST | `/api/profile` | Protected | Create profile |
| PUT | `/api/profile` | Protected | Update profile |
| GET | `/api/dashboard/summary` | Protected | Dashboard data |
| GET | `/api/appointments` | Protected | List appointments |
| POST | `/api/appointments` | Protected | Create appointment |
| PUT | `/api/appointments/:id` | Protected | Update appointment |
| DELETE | `/api/appointments/:id` | Protected | Delete appointment |
| GET | `/api/medications` | Protected | List medications |
| POST | `/api/medications` | Protected | Add medication |
| PATCH | `/api/medications/:id/status` | Protected | Update status |
| DELETE | `/api/medications/:id` | Protected | Delete medication |
| GET | `/api/notes` | Protected | List notes |
| POST | `/api/notes` | Protected | Add note |
| DELETE | `/api/notes/:id` | Protected | Delete note |

**Authentication:** All protected routes require `Authorization: Bearer <token>` header.

---

## 📦 Features Implemented

- ✅ Patient Signup & Login with JWT
- ✅ Password hashing with bcryptjs
- ✅ Protected routes (frontend + backend)
- ✅ Dashboard with summary (patient info, next appointment, today's medication, progress)
- ✅ Patient Profile — create & update
- ✅ Appointments — full CRUD + status management
- ✅ Medication Reminders — add, mark Taken/Missed/Pending, delete
- ✅ Notes/Questions — add, list, delete with categories
- ✅ Resources section — 5 static guidance cards
- ✅ Input validation on all forms
- ✅ Proper HTTP status codes (200, 201, 400, 401, 404, 500)
- ✅ CORS enabled
- ✅ .env based config, no hard-coded secrets
- ✅ Responsive layout

---

## ⚠️ Known Limitations

- No edit functionality for notes (delete and re-add)
- No pagination (suitable for demo data volumes)
- No real-time notifications
- Frontend uses local `localStorage` for token storage
- Deployment not configured (local setup only)

---

## 📸 Screenshots

*(Add screenshots folder after running the app)*

---

*Built by Nisha Kumari Singh | Quantae Technology Internship Assessment*
