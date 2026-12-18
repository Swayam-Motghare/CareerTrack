import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import ApplicationModal from "./components/ApplicationModal";
import ApplicationsPage from "./pages/ApplicationsPage";
import InterviewsPage from "./pages/InterviewsPage";
import SettingsPage from "./pages/SettingsPage";
import {
  fetchApplications,
  createApplication,
  updateApplication,
  deleteApplication,
} from "./services/api";
import "./App.css";

function App() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activePage, setActivePage] = useState("dashboard");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);
  const [profile, setProfile] = useState({
    name: "My Workspace",
    role: "Job Seeker",
  });

  useEffect(() => {
    async function loadApplications() {
      try {
        setLoading(true);
        setError("");
        const data = await fetchApplications();
        setApplications(data);
      } catch (err) {
        setError(err.message || "Failed to load applications");
      } finally {
        setLoading(false);
      }
    }

    loadApplications();
  }, []);

  function handleOpenAddModal() {
    setEditingApplication(null);
    setIsModalOpen(true);
  }

  function handleOpenEditModal(application) {
    setEditingApplication(application);
    setIsModalOpen(true);
  }

  async function handleSaveApplication(formData) {
    try {
      setError("");
      if (editingApplication) {
        const updated = await updateApplication(editingApplication.id, formData);
        setApplications((prev) =>
          prev.map((app) => (app.id === updated.id ? updated : app))
        );
      } else {
        const created = await createApplication(formData);
        setApplications((prev) => [created, ...prev]);
      }
    } catch (err) {
      setError(err.message || "Failed to save application");
      throw err;
    }
  }

  async function handleDeleteApplication(id) {
    try {
      setError("");
      await deleteApplication(id);
      setApplications((prev) => prev.filter((app) => app.id !== id));
    } catch (err) {
      setError(err.message || "Failed to delete application");
    }
  }

  return (
    <div className="app">
      <Navbar
        activePage={activePage}
        onNavigate={setActivePage}
        profile={profile}
      />

      <main className="main">
        {error && <p className="form-error">{error}</p>}

        {loading ? (
          <p>Loading applications...</p>
        ) : (
          <>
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
          </>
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
