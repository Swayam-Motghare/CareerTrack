import { useState, useEffect, useRef } from "react";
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
  const [failedRollback, setFailedRollback] = useState(null);
  const pendingTransitionRef = useRef(null);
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
        const previousStatus = editingApplication.applicationStatus;
        const updated = await updateApplication(editingApplication.id, formData);
        setApplications((prev) =>
          prev.map((app) => (app.id === updated.id ? updated : app))
        );

        if (
          previousStatus !== "Interview" &&
          updated.applicationStatus === "Interview"
        ) {
          pendingTransitionRef.current = {
            applicationId: updated.id,
            previousStatus,
          };
          setEditingInterview(null);
          setPreselectedApplicationId(updated.id);
          setIsInterviewModalOpen(true);
        }
      } else {
        const created = await createApplication(formData);
        setApplications((prev) => [created, ...prev]);

        if (created.applicationStatus === "Interview") {
          pendingTransitionRef.current = {
            applicationId: created.id,
            previousStatus: "Applied",
          };
          setEditingInterview(null);
          setPreselectedApplicationId(created.id);
          setIsInterviewModalOpen(true);
        }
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
      pendingTransitionRef.current = null;
    } catch (err) {
      setError(err.message || "Failed to save interview");
      throw err;
    }
  }

  async function restorePendingStatus(transition) {
    try {
      setError("");
      const reverted = await updateApplication(transition.applicationId, {
        applicationStatus: transition.previousStatus,
      });
      pendingTransitionRef.current = null;
      setFailedRollback(null);
      setApplications((prev) =>
        prev.map((app) => (app.id === reverted.id ? reverted : app))
      );
    } catch (err) {
      setFailedRollback(transition);
      setError(
        err.message || "Failed to restore previous application status"
      );
    }
  }

  async function handleCloseInterviewModal() {
    setIsInterviewModalOpen(false);

    if (pendingTransitionRef.current) {
      await restorePendingStatus(pendingTransitionRef.current);
    }
  }

  async function handleRetryRollback() {
    if (failedRollback) {
      await restorePendingStatus(failedRollback);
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
        {error && (
          <div className="form-error">
            <span>{error}</span>
            {failedRollback && (
              <button
                type="button"
                className="btn-edit"
                style={{ marginLeft: "10px" }}
                onClick={handleRetryRollback}
              >
                Retry Status Restore
              </button>
            )}
          </div>
        )}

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
          onClose={handleCloseInterviewModal}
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
