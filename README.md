# CareerTrack

CareerTrack is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) job application tracking platform. It helps job seekers organize their applications, track interview stages, and monitor their job-search progress in one centralized dashboard.

---

## Features & Functionality

- **Dynamic Dashboard:** Real-time statistics (Total Applications, Interviews, Offers, Rejected) calculated from MongoDB records.
- **Full Application CRUD:** Add, view, edit, and delete job applications with company name, job title, location, work mode, applied date, status, and notes.
- **Search & Status Filtering:** Search by company or position and filter by status (`Applied`, `Assessment`, `Interview`, `Offer`, `Rejected`, `Withdrawn`).
- **Multi-Page Navigation:** Dedicated **Dashboard**, **Applications**, **Interviews**, and **Settings** views.
- **Responsive Design:** Adapts cleanly to desktop, tablet, and mobile screens, including a mobile card layout for tables.

---

## Technologies Used

- **Frontend:** React.js (Vite), JavaScript (ES6+), CSS3
- **Backend:** Node.js, Express.js, REST API
- **Database:** MongoDB, Mongoose
- **Other Tools:** `cors`, `dotenv`, `nodemon`, Git, GitHub, VS Code, Code0

---

## Application Architecture

```text
CareerTrack/
├── client/                  # React frontend (Vite)
│   ├── src/
│   │   ├── components/      # Navbar, Dashboard, ApplicationModal
│   │   ├── pages/           # ApplicationsPage, InterviewsPage, SettingsPage
│   │   ├── services/        # api.js (Fetch API client)
│   │   ├── App.jsx          # Root state & page routing
│   │   └── App.css          # Responsive styles
│   └── package.json
├── server/                  # Node.js + Express backend
│   ├── config/db.js         # MongoDB connection
│   ├── controllers/         # applicationController.js
│   ├── models/              # Application.js (Mongoose schema)
│   ├── routes/              # applicationRoutes.js
│   ├── server.js            # Express app entry point
│   ├── .env.example
│   └── package.json
└── README.md
```

### API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/health` | Server health check |
| `GET` | `/api/applications` | Fetch all applications |
| `GET` | `/api/applications/:id` | Fetch a single application |
| `POST` | `/api/applications` | Create a new application |
| `PUT` | `/api/applications/:id` | Update an existing application |
| `DELETE` | `/api/applications/:id` | Delete an application |
| `GET` | `/api/dashboard/stats` | Get aggregated dashboard counts |

---

## Setup & Installation

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB (local instance or MongoDB Atlas)

### 1. Clone the Repository
```bash
git clone <your-github-repo-url>
cd CareerTrack
```

### 2. Backend Setup
```bash
cd server
npm install
```
Create a `.env` file in `server/` (you can copy `server/.env.example`):
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

### 3. Frontend Setup
```bash
cd ../client
npm install
```

---

## Running the Application

1. **Start the Backend** (from `server/`):
   ```bash
   npm run dev
   ```
   The API will run at `http://localhost:5000`.

2. **Start the Frontend** (from `client/`):
   ```bash
   npm run dev
   ```
   Open the local Vite URL shown in the terminal (usually `http://localhost:5173`).

---

## Screenshots

> Add screenshots of your Dashboard, Add/Edit Application modal, and Mobile view here before submitting.

---

## AI Development Experience

> Summarize your experience using AI tools (including Code0) during development—what worked well, what you verified manually, and how it helped you learn.

---

## Code0 Usage Examples

> Document 3–5 **actual** development activities where you used the **Code0 VS Code Extension**. Do not fabricate usage.

### Activity 1: [Title]
1. **Task:** ...
2. **How Code0 assisted:** ...
3. **What I independently verified:** ...
4. **Final outcome:** ...

### Activity 2: [Title]
1. **Task:** ...
2. **How Code0 assisted:** ...
3. **What I independently verified:** ...
4. **Final outcome:** ...

### Activity 3: [Title]
1. **Task:** ...
2. **How Code0 assisted:** ...
3. **What I independently verified:** ...
4. **Final outcome:** ...
