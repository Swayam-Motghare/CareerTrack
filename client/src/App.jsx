import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import ApplicationModal from "./components/ApplicationModal";
import InterviewModal from "./components/InterviewModal";
import ApplicationsPage from "./pages/ApplicationsPage";
import InterviewsPage from "./pages/InterviewsPage";
import SettingsPage from "./pages/SettingsPage";
import {
  fetchApplications,
  createApplication,
  updateApplication,
  deleteApplication,
  fetchInterviews,
  createInterview,
  updateInterview,
  deleteInterview,
} from "./services/api";
import "./App.css";

function App() {
  const [applications, setApplications] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activePage, setActivePage] = useState("dashboard");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);
  const [isInterviewModalOpen, setIsInterviewModalOpen] = useState(false);
  const [editingInterview, setEditingInterview] = useState(null);
  const [preselectedApplicationId, setPreselectedApplicationId] = useState("");
  const [profile, setProfile] = useState({
    name: "My Workspace",
    role: "Job Seeker",
  });

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError("");
        const [appsData, interviewsData] = await Promise.all([
          fetchApplications(),
          fetchInterviews(),
        ]);
        setApplications(appsData);
        setInterviews(interviewsData);
      } catch (err) {
        setError(err.message || "Failed to load data");
      } finally {
        setLoading(false);
      }
    }

    loadData();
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
      setInterviews((prev) =>
        prev.filter((interview) => interview.applicationId !== id)
      );
    } catch (err) {
      setError(err.message || "Failed to delete application");
    }
  }

  function handleOpenAddInterviewModal(applicationId = "") {
    setEditingInterview(null);
    setPreselectedApplicationId(
      typeof applicationId === "string" ? applicationId : ""
    );
    setIsInterviewModalOpen(true);
  }

  function handleOpenEditInterviewModal(interview) {
    setEditingInterview(interview);
    setIsInterviewModalOpen(true);
  }

  async function handleSaveInterview(formData) {
    try {
      setError("");
      if (editingInterview) {
        const updated = await updateInterview(editingInterview.id, formData);
        setInterviews((prev) =>
          prev.map((item) => (item.id === updated.id ? updated : item))
        );
      } else {
        const created = await createInterview(formData);
        setInterviews((prev) => [created, ...prev]);
      }
    } catch (err) {
      setError(err.message || "Failed to save interview");
      throw err;
    }
  }

  async function handleDeleteInterview(id) {
    try {
      setError("");
      await deleteInterview(id);
      setInterviews((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message || "Failed to delete interview");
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
                interviews={interviews}
                applications={applications}
                onOpenAddInterviewModal={handleOpenAddInterviewModal}
                onEditInterview={handleOpenEditInterviewModal}
                onDeleteInterview={handleDeleteInterview}
              />
            )}

            {activePage === "settings" && (
              <SettingsPage profile={profile} onUpdateProfile={setProfile} />
            )}
          </>
        )}
      </main>

      {isModalOpen && (
        <ApplicationModal
          key={editingApplication?.id || "new"}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSaveApplication={handleSaveApplication}
          editingApplication={editingApplication}
        />
      )}

      {isInterviewModalOpen && (
        <InterviewModal
          key={editingInterview?.id || preselectedApplicationId || "new"}
          isOpen={isInterviewModalOpen}
          onClose={() => setIsInterviewModalOpen(false)}
          onSaveInterview={handleSaveInterview}
          editingInterview={editingInterview}
          applications={applications}
          preselectedApplicationId={preselectedApplicationId}
        />
      )}
    </div>
  );
}

export default App;
