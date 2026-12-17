import { useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import ApplicationModal from "./components/ApplicationModal";
import ApplicationsPage from "./pages/ApplicationsPage";
import InterviewsPage from "./pages/InterviewsPage";
import SettingsPage from "./pages/SettingsPage";
import "./App.css";

const INITIAL_APPLICATIONS = [
  {
    id: 1,
    companyName: "Google",
    jobTitle: "Frontend Developer",
    applicationDate: "2026-12-12",
    applicationStatus: "Interview",
    jobLocation: "Bengaluru",
    workMode: "Hybrid",
    notes: "",
  },
  {
    id: 2,
    companyName: "Infosys",
    jobTitle: "Software Developer",
    applicationDate: "2026-12-10",
    applicationStatus: "Applied",
    jobLocation: "Pune",
    workMode: "On-site",
    notes: "",
  },
  {
    id: 3,
    companyName: "TCS",
    jobTitle: "Software Engineer",
    applicationDate: "2026-12-08",
    applicationStatus: "Assessment",
    jobLocation: "Nagpur",
    workMode: "On-site",
    notes: "",
  },
];

function App() {
  const [applications, setApplications] = useState(INITIAL_APPLICATIONS);
  const [activePage, setActivePage] = useState("dashboard");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);
  const [profile, setProfile] = useState({
    name: "My Workspace",
    role: "Job Seeker",
  });

  function handleOpenAddModal() {
    setEditingApplication(null);
    setIsModalOpen(true);
  }

  function handleOpenEditModal(application) {
    setEditingApplication(application);
    setIsModalOpen(true);
  }

  function handleSaveApplication(formData) {
    if (editingApplication) {
      setApplications((prev) =>
        prev.map((app) =>
          app.id === editingApplication.id ? { ...formData, id: app.id } : app
        )
      );
    } else {
      const applicationWithId = {
        ...formData,
        id: Date.now(),
      };
      setApplications((prev) => [applicationWithId, ...prev]);
    }
  }

  function handleDeleteApplication(id) {
    setApplications((prev) => prev.filter((app) => app.id !== id));
  }

  return (
    <div className="app">
      <Navbar
        activePage={activePage}
        onNavigate={setActivePage}
        profile={profile}
      />

      <main className="main">
        {activePage === "dashboard" && (
          <Dashboard
            applications={applications}
            onOpenAddModal={handleOpenAddModal}
            onEditApplication={handleOpenEditModal}
            onDeleteApplication={handleDeleteApplication}
          />
        )}

        {activePage === "applications" && (
          <ApplicationsPage
            applications={applications}
            onOpenAddModal={handleOpenAddModal}
            onEditApplication={handleOpenEditModal}
            onDeleteApplication={handleDeleteApplication}
          />
        )}

        {activePage === "interviews" && (
          <InterviewsPage
            applications={applications}
            onOpenAddModal={handleOpenAddModal}
            onEditApplication={handleOpenEditModal}
          />
        )}

        {activePage === "settings" && (
          <SettingsPage profile={profile} onUpdateProfile={setProfile} />
        )}
      </main>

      <ApplicationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSaveApplication={handleSaveApplication}
        editingApplication={editingApplication}
      />
    </div>
  );
}

export default App;
