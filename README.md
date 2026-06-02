# Internship Management Platform (MERN Stack)

A complete full-stack Internship Management Platform built using the **MERN** (MongoDB, Express.js, React.js, Node.js) stack. This project is structured in a beginner-friendly way with comprehensive comments, clean layouts, and role-based validation, making it an excellent resource for placement preparation and coding interviews.

---

## 🚀 Key Features

* **Authentication & Role Authorization**: Secure signup, login, and token validation using **JWT** and **bcryptjs** password hashing. Supports **Student**, **Recruiter**, and **Admin** profiles.
* **Student Panel**: Browse internships, search listings by role/company/location, submit resume Google Drive links, and track application status.
* **Recruiter Panel**: Post new internship openings, update listings, delete openings, and audit applicant lists (review CV links and change status).
* **Admin Dashboard**: Audit system-wide numbers (user counts, active postings, and submissions) in analytics cards, moderate listings, and manage user directories.
* **Responsive Slate UI**: Sleek dark slate layout utilizing modern CSS variables, grids, flexbox alignments, customized tables, status badges, and loading animation spinners.

---

## 📁 Repository Structure Map

```text
intershipsummit/
├── server/                 # Backend Node.js / Express.js Application
│   ├── config/             # DB settings
│   ├── controllers/        # Business logic controllers
│   ├── middleware/         # JWT validations & Role authorization guards
│   ├── models/             # Mongoose MongoDB Schemas
│   ├── routes/             # REST route bindings
│   ├── server.js           # Server runner & global configs
│   └── seed.js             # DB clean-and-seed helper
│
└── client/                 # Frontend React.js Application (Vite)
    ├── src/
    │   ├── components/     # Reusable layout fragments (Navbar, Sidebar, guards)
    │   ├── context/        # Global AuthState Context
    │   ├── pages/          # Full UI views (Dashboards, login, details, lists)
    │   ├── services/       # Axios API client interceptor settings
    │   ├── App.jsx         # App router config
    │   ├── index.css       # Core vanilla CSS design variables and styling
    │   └── main.jsx        # App mounting point
```

---

## 🛠️ Local Installation & Run Steps

### 1. Database Configuration
1. Make sure you have a local MongoDB server running on your system (default URI: `mongodb://127.0.0.1:27017/internship_db`).
2. If using MongoDB Atlas, modify the `MONGO_URI` variable inside `server/.env` to point to your cluster.

### 2. Seed Database
Run the database seed script to clear old data and inject default users, listings, and applications:
```bash
cd server
node seed.js
```

### 3. Run Backend Server (Port 5050)
Start the Express server:
```bash
cd server
npm install
npm start
```

### 4. Run Frontend React App (Port 5173)
Start the Vite developer server:
```bash
cd client
npm install
npm run dev
```
Open **[http://localhost:5173/](http://localhost:5173/)** in your browser.

---

## 👥 Default Accounts for Testing

Use these pre-seeded profiles to test user flows:

| Role | Email Address | Password | Core Access |
| :--- | :--- | :--- | :--- |
| **Student** | `student@example.com` | `password123` | Apply to jobs, track resume review states. |
| **Recruiter** | `recruiter@example.com` | `password123` | Create job postings, update application statuses. |
| **Admin** | `admin@example.com` | `password123` | Access stats, delete users, delete postings. |

---

## 🎓 Placement & Interview Preparation
For a detailed guide on the database designs, security rules, request lifecycles, and answers to the **top 14 MERN stack interview questions**, check out the:
👉 **[MERN Stack Placement & Interview Guide (placement.md)](file:///c:/Users/HP/Desktop/intershipsummit/placement.md)**
