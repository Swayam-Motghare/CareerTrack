# CareerTrack

CareerTrack is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) job application tracking platform designed to help job seekers organize and manage their job applications and interview processes in one place.

---

## 1. Project Overview

### Problem Statement
Job seekers applying to multiple roles often rely on scattered spreadsheets or notes, making it difficult to track which companies they applied to, the current application status, and upcoming or completed interview rounds.

### Purpose
CareerTrack centralizes the job-search workflow into a single dashboard. Users can record job applications, monitor application statistics, search and filter records, and schedule multiple interview rounds linked to specific applications.

---

## 2. Features

- **Dashboard with Live Statistics:** Displays total applications, interviews, offers, and rejected counts dynamically calculated from MongoDB records.
- **Job Application Management:** Create, view, edit, and delete job applications with company name, job title, location, work mode (`Remote`, `Hybrid`, `On-site`), job type (`Full-time`, `Internship`, `Part-time`, `Contract`), applied date, status, and notes. The backend model also supports job URL and salary fields, although these are not currently exposed in the application form.
- **Search & Status Filtering:** Search applications by company name or job title and filter by status (`Applied`, `Assessment`, `Interview`, `Offer`, `Rejected`, `Withdrawn`).
- **Automatic Interview Scheduling Workflow:** Transitioning an application from a non-`Interview` status to `Interview` saves the application first and automatically opens `InterviewModal` with that application preselected. Canceling before scheduling restores the previous status in MongoDB (or `Applied` for a newly created application), with a retry option if the rollback request fails.
- **Interview Round Management:** Create, view, edit, and delete multiple interview rounds per application (`Scheduled`, `Completed`, `Rescheduled`, `Cancelled`), including date, time, type (`Online`, `Phone`, `In-person`), interviewer, meeting link, preparation notes, and outcome.
- **Cascading Cleanup:** Deleting an application automatically deletes all associated interview records in MongoDB.
- **Form Validation & Error Handling:** Client-side required-field validation, async loading states (`Saving...`) that prevent duplicate submissions, and backend Mongoose/ObjectId/JSON validation.
- **Responsive UI:** Fixed-sidebar desktop layout with independent main-area scrolling, and a stacked mobile layout with card-style tables on screens `<= 600px`.

---

## 3. Technology Stack

- **Frontend:** React.js (`^19.3.1`), Vite (`^8.4.3`), JavaScript (ES6+), CSS3
- **Backend:** Node.js, Express.js (`^4.21.2`), REST API
- **Database:** MongoDB, Mongoose (`^8.9.5`)
- **Supporting Packages:** `cors`, `dotenv`, `nodemon`
- **Testing & Linting:** Vitest, Supertest, `mongodb-memory-server`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`, ESLint

---

## 4. Project Architecture

CareerTrack separates the React frontend (`client/`) from the Express/MongoDB backend (`server/`). The frontend communicates with the backend via a centralized `fetch` service (`client/src/services/api.js`), which normalizes MongoDB `_id` fields and date formats for React state.

```mermaid
flowchart LR
    UI["React UI (Pages & Modals)"] --> API["api.js (Fetch Service)"]
    API -->|HTTP / JSON| Express["Express Server (server.js)"]
    Express --> Routes["Routes (/api/applications, /api/interviews)"]
    Routes --> Controllers["Controllers (Validation & Logic)"]
    Controllers --> Models["Mongoose Models (Application, Interview)"]
    Models --> MongoDB[("MongoDB")]
```

### Directory Structure

```text
CareerTrack/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ApplicationModal.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── InterviewModal.jsx
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── ApplicationsPage.jsx
│   │   │   ├── InterviewsPage.jsx
│   │   │   └── SettingsPage.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── tests/
│   │   │   ├── ApplicationModal.test.jsx
│   │   │   ├── AppWorkflow.test.jsx
│   │   │   ├── InterviewsPage.test.jsx
│   │   │   └── setup.js
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── applicationController.js
│   │   └── interviewController.js
│   ├── models/
│   │   ├── Application.js
│   │   └── Interview.js
│   ├── routes/
│   │   ├── applicationRoutes.js
│   │   └── interviewRoutes.js
│   ├── tests/
│   │   └── api.test.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

### Database Relationship
- `Application` is the parent collection.
- `Interview` references `Application` through `applicationId` (`mongoose.Schema.Types.ObjectId`, `ref: "Application"`).
- One application can have multiple `Interview` documents (multiple rounds). Deleting an `Application` triggers `Interview.deleteMany({ applicationId })` to prevent orphaned records.

---

## 5. Installation and Setup

### Prerequisites
- **Node.js:** `20.19+` or `22.12+` (required by Vite 8)
- **MongoDB:** Local MongoDB instance or MongoDB Atlas cluster

### 1. Clone the Repository
```bash
git clone https://github.com/Swayam-Motghare/CareerTrack.git
cd CareerTrack
```

### 2. Backend Setup
```bash
cd server
npm install
```
Create `server/.env` from `server/.env.example`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/careertrack
```
*(Replace `MONGO_URI` with your MongoDB Atlas connection string if using Atlas. Do not commit `.env`.)*

### 3. Frontend Setup
```bash
cd ../client
npm install
```
*(Optional: set `VITE_API_URL` in `client/.env` if the backend runs on a non-default URL; defaults to `http://localhost:5000/api`.)*

### 4. Start the Application
Start the backend (from `server/`):
```bash
npm run dev
```
Start the frontend (from `client/`):
```bash
npm run dev
```
- **Backend API:** `http://localhost:5000`
- **Frontend App:** `http://localhost:5173` (or the Vite port shown in your terminal)

---

## 6. API Documentation

### Application Endpoints (`/api/applications`)

| Method | Endpoint | Purpose | Request Body / Params |
|---|---|---|---|
| `GET` | `/api/applications` | Fetch all applications | — |
| `GET` | `/api/applications/:id` | Fetch a single application | `:id` (MongoDB ObjectId) |
| `POST` | `/api/applications` | Create a new application | JSON (`companyName`, `jobTitle` required) |
| `PUT` | `/api/applications/:id` | Update an existing application | `:id`, JSON fields to update |
| `DELETE` | `/api/applications/:id` | Delete an application and its interviews | `:id` |

### Interview Endpoints (`/api/interviews`)

| Method | Endpoint | Purpose | Request Body / Params |
|---|---|---|---|
| `GET` | `/api/interviews` | Fetch all interviews (optional `?applicationId=`) | Query `applicationId` (optional) |
| `GET` | `/api/interviews/:id` | Fetch a single interview | `:id` (MongoDB ObjectId) |
| `POST` | `/api/interviews` | Schedule a new interview | JSON (`applicationId`, `interviewRound`, `interviewDate`, `interviewTime` required) |
| `PUT` | `/api/interviews/:id` | Update an interview | `:id`, JSON fields to update |
| `DELETE` | `/api/interviews/:id` | Delete an interview | `:id` |

### Other Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/` | API root info |
| `GET` | `/api/health` | Server and MongoDB connectivity status |
| `GET` | `/api/dashboard/stats` | Aggregated counts (`total`, `interviews`, `offers`, `rejected`) |

---

## 7. Testing

### Backend Tests
Uses Vitest, Supertest, and `mongodb-memory-server` (isolated in-memory database):
```bash
cd server
npm test
```

### Frontend Tests, Lint, and Build
```bash
cd client
npm test
npm run lint
npm run build
```

---

## 8. Screenshots

### Dashboard
![CareerTrack Dashboard](docs/screenshots/dashboard.jpg)

### Applications Page
![CareerTrack Applications Page](docs/screenshots/applications.jpg)

### Interviews Page
![CareerTrack Interviews Page](docs/screenshots/interviews.jpg)

### Settings Page
![CareerTrack Settings Page](docs/screenshots/settings.jpg)

---

## 9. Code0 AI Development Experience

### Activity 1: Project Architecture Analysis

**Task:** Understand the existing architecture and data flow of the CareerTrack MERN application.

**How Code0 helped:** Used Code0 alongside Codex CLI to inspect the project structure and understand the React frontend, Express backend, MongoDB models, API integration, application workflows, and interview scheduling logic.

**Independent verification:** Reviewed the relevant source files, including `App.jsx`, `api.js`, backend routes, controllers, and Mongoose models.

**Final outcome:** Developed a clearer understanding of the existing architecture, frontend-to-backend communication, database relationships, and areas requiring further improvement.

### Activity 2: API and MongoDB Integration Review

**Task:** Understand and evaluate the API communication and MongoDB database operations in CareerTrack.

**How Code0 helped:** Used Code0 alongside Codex CLI to trace Application and Interview CRUD operations across frontend API services, Express routes, controllers, and Mongoose models. It also examined schema validation, ObjectId validation, database relationships, and error handling.

**Independent verification:** Reviewed the relevant frontend API functions, backend routes, controllers, and database models. Cross-checked the identified validation and relationship behavior against the implementation.

**Final outcome:** Established a clear understanding of the complete frontend-to-database request flow and identified potential improvements, including transactional cascade deletion, interview time validation, scheduling conflict checks, and backend status synchronization.

### Activity 3: Validation and Error-Handling Review

**Task:** Review form validation, API error handling, backend validation, MongoDB connection handling, and failure scenarios across the CareerTrack MERN application.

**How Code0 helped:** Used Code0 alongside Codex CLI to inspect frontend forms, the shared API service, Express middleware, controllers, Mongoose schemas, and database connection logic. It identified existing validation behavior, error-handling gaps, and realistic failure scenarios without modifying project files.

**Independent verification:** Reviewed the findings against the referenced source files and distinguished confirmed implementation gaps from hypothetical risks requiring runtime or deployment evidence.

**Final outcome:** Gained a clearer understanding of how CareerTrack handles invalid input, failed API requests, database connection errors, and duplicate submissions. Identified potential improvements, including structured validation responses, request-body validation, clearer network error messages, idempotency protection, and database connection recovery.

---

## 10. Known Limitations and Future Improvements

### Current Limitations
- No authentication or multi-user support (single-workspace mode).
- Settings profile changes (`SettingsPage.jsx`) are stored in React state only and do not persist to MongoDB.
- No calendar integration, email notifications, or automatic interview reminders.
- No interview scheduling conflict detection (overlapping dates/times are allowed).
- No API idempotency protection for retried requests.
- Backend validation errors return a single `message` string rather than structured field-level error objects.
- Application deletion and related interview deletion (`Interview.deleteMany`) run sequentially rather than inside a MongoDB transaction.
- Deleting or cancelling an interview does not automatically update the associated application's status.

### Future Enhancements
- User authentication (JWT/bcrypt) and per-user application/interview isolation.
- Persisting workspace profile settings in MongoDB.
- Structured field-level validation responses and interview time/conflict checks.
- Calendar export/integration and reminder notifications.

---

## Setup and Testing Guide for Evaluators

This guide walks a technical evaluator through downloading, configuring, running, and testing CareerTrack on a fresh computer.

### 1. Prerequisites

- **Node.js:** `20.19+` or `22.12+` (required by Vite 8) — [nodejs.org](https://nodejs.org/)
- **npm:** Included with Node.js
- **MongoDB:** [MongoDB Community Server](https://www.mongodb.com/try/download/community) (local) or [MongoDB Atlas](https://www.mongodb.com/atlas) (cloud)
- **Git:** [git-scm.com](https://git-scm.com/)
- **Web Browser:** Any modern browser (Chrome, Edge, Firefox)

### 2. Clone the Repository

```bash
git clone https://github.com/Swayam-Motghare/CareerTrack.git
cd CareerTrack
```

### 3. Backend Environment Configuration

Create `server/.env` (you can copy `server/.env.example`):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/careertrack
```

- `PORT`: Port on which the Express server listens (defaults to `5000` if omitted).
- `MONGO_URI`: MongoDB connection string.
  - **Local MongoDB:** Use `mongodb://127.0.0.1:27017/careertrack`.
  - **MongoDB Atlas:** Replace `MONGO_URI` with your Atlas connection string, e.g.:
    `mongodb+srv://<username>:<password>@<cluster>.mongodb.net/careertrack?retryWrites=true&w=majority`

### 4. Frontend Environment Configuration

`client/src/services/api.js` reads `import.meta.env.VITE_API_URL` and defaults to `http://localhost:5000/api`.

To configure it explicitly, create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 5. Install Dependencies

Install backend dependencies:
```bash
cd server
npm install
```

Install frontend dependencies (return to the repository root first):
```bash
cd ..
cd client
npm install
```

### 6. Run the Application

Open **two separate terminal windows**:

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
```
Expected output: `MongoDB connected: ...` and `Server running on http://localhost:5000`.

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
```
Open the local Vite URL shown in the terminal (typically `http://localhost:5173`).

### 7. Database Verification

- No pre-populated database is included in the repository.
- MongoDB automatically creates the `careertrack` database and the `applications` / `interviews` collections on the first write.
- You can verify connectivity at `http://localhost:5000/api/health` (`{"status":"ok","database":"connected",...}`) and inspect persisted records at `http://localhost:5000/api/applications` and `http://localhost:5000/api/interviews`.

### 8. Application Testing Checklist

**Dashboard**
- [ ] Open the dashboard at `http://localhost:5173`.
- [ ] Check application statistics (Total Applications, Interviews, Offers, Rejected).
- [ ] Verify statistics match the stored records.

**Applications**
- [ ] Create a job application via `+ Add Application`.
- [ ] View the application in both Dashboard and Applications pages.
- [ ] Edit its details and change its status.
- [ ] Delete the application.
- [ ] Verify required-field validation (empty Company Name or Job Title shows an error).

**Interviews**
- [ ] Schedule an interview manually via `+ Schedule Interview` on the Interviews page.
- [ ] Edit an interview.
- [ ] Delete an interview.
- [ ] Schedule multiple interview rounds for the same application.
- [ ] Verify associated company and job title appear on each interview row.

**Automatic Interview Scheduling**
- [ ] Create an application with `Interview` status (or edit an existing non-`Interview` application to `Interview`).
- [ ] Verify `InterviewModal` opens automatically with that application preselected.
- [ ] Schedule the interview and confirm the application stays `Interview`.
- [ ] Test canceling `InterviewModal` before saving and verify the previous status is restored (`Applied` for a new application, or the exact previous status for an existing one).
- [ ] If a status-restoration request fails, verify the **Retry Status Restore** button appears and works.

**Data Persistence**
- [ ] Refresh the browser and verify application and interview records remain.
- [ ] Restart the backend (`npm run dev`) and verify records remain.

### 9. Automated Testing Commands

**Frontend:**
```bash
cd client
npm test
npm run lint
npm run build
```

**Backend (uses `mongodb-memory-server`, isolated from your dev database):**
```bash
cd server
npm test
```

### 10. Troubleshooting

- **`ECONNREFUSED 127.0.0.1:27017`:** Local MongoDB is not running. Start the MongoDB service (`net start MongoDB` in an elevated PowerShell on Windows) or use a MongoDB Atlas `MONGO_URI` in `server/.env`.
- **Missing `.env` file:** Copy `server/.env.example` to `server/.env` and set `MONGO_URI`.
- **Port `5000` already in use:** Change `PORT` in `server/.env` (e.g., `PORT=5001`) and update `VITE_API_URL` in `client/.env` to match.
- **Frontend unable to connect to backend:** Ensure the backend is running on port `5000` and `VITE_API_URL` in `client/.env` points to `http://localhost:5000/api`.
- **Missing npm dependencies:** Run `npm install` inside both `server/` and `client/`.

### 11. Security and Configuration Notes

- `.env` files are listed in `.gitignore` and must never be committed.
- `server/.env.example` contains placeholders only, not real credentials.
- Evaluators must configure their own local MongoDB or MongoDB Atlas connection.
