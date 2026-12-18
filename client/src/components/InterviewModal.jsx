import { useState } from "react";

const INITIAL_INTERVIEW_FORM = {
  applicationId: "",
  interviewRound: "",
  interviewDate: new Date().toISOString().split("T")[0],
  interviewTime: "10:00",
  interviewer: "",
  meetingLink: "",
  interviewType: "Online",
  interviewStatus: "Scheduled",
  notes: "",
  outcome: "",
};

export default function InterviewModal({
  isOpen,
  onClose,
  onSaveInterview,
  editingInterview,
  applications,
  preselectedApplicationId = "",
}) {
  const [formData, setFormData] = useState(() =>
    editingInterview
      ? {
          applicationId: editingInterview.applicationId || "",
          interviewRound: editingInterview.interviewRound || "",
          interviewDate:
            editingInterview.interviewDate ||
            new Date().toISOString().split("T")[0],
          interviewTime: editingInterview.interviewTime || "10:00",
          interviewer: editingInterview.interviewer || "",
          meetingLink: editingInterview.meetingLink || "",
          interviewType: editingInterview.interviewType || "Online",
          interviewStatus: editingInterview.interviewStatus || "Scheduled",
          notes: editingInterview.notes || "",
          outcome: editingInterview.outcome || "",
        }
      : {
          ...INITIAL_INTERVIEW_FORM,
          applicationId: preselectedApplicationId || applications[0]?.id || "",
        }
  );
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  if (!isOpen) return null;

  const isEditing = Boolean(editingInterview);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSaving) return;

    if (
      !formData.applicationId ||
      !formData.interviewRound.trim() ||
      !formData.interviewDate ||
      !formData.interviewTime
    ) {
      setError("Application, round, date, and time are required.");
      return;
    }

    setError("");
    setIsSaving(true);

    try {
      await onSaveInterview({
        ...formData,
        interviewRound: formData.interviewRound.trim(),
        interviewer: formData.interviewer.trim(),
        meetingLink: formData.meetingLink.trim(),
        notes: formData.notes.trim(),
        outcome: formData.outcome.trim(),
      });

      setFormData(INITIAL_INTERVIEW_FORM);
      onClose();
    } catch (err) {
      setError(err.message || "Failed to save interview. Please try again.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="modal-overlay" onClick={() => !isSaving && onClose()}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEditing ? "Edit Interview" : "Schedule Interview"}</h2>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            disabled={isSaving}
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {error && <p className="form-error">{error}</p>}

          <div className="form-group">
            <label htmlFor="applicationId">Application *</label>
            <select
              id="applicationId"
              name="applicationId"
              value={formData.applicationId}
              onChange={handleChange}
            >
              <option value="">Select an application</option>
              {applications.map((app) => (
                <option key={app.id} value={app.id}>
                  {app.companyName} — {app.jobTitle}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="interviewRound">Interview Round *</label>
            <input
              id="interviewRound"
              name="interviewRound"
              type="text"
              placeholder="e.g. Technical Round 1"
              value={formData.interviewRound}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="interviewDate">Date *</label>
              <input
                id="interviewDate"
                name="interviewDate"
                type="date"
                value={formData.interviewDate}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="interviewTime">Time *</label>
              <input
                id="interviewTime"
                name="interviewTime"
                type="time"
                value={formData.interviewTime}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="interviewType">Type</label>
              <select
                id="interviewType"
                name="interviewType"
                value={formData.interviewType}
                onChange={handleChange}
              >
                <option value="Online">Online</option>
                <option value="Phone">Phone</option>
                <option value="In-person">In-person</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="interviewStatus">Status</label>
              <select
                id="interviewStatus"
                name="interviewStatus"
                value={formData.interviewStatus}
                onChange={handleChange}
              >
                <option value="Scheduled">Scheduled</option>
                <option value="Completed">Completed</option>
                <option value="Rescheduled">Rescheduled</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="interviewer">Interviewer</label>
              <input
                id="interviewer"
                name="interviewer"
                type="text"
                placeholder="Optional interviewer name"
                value={formData.interviewer}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="meetingLink">Meeting Link</label>
              <input
                id="meetingLink"
                name="meetingLink"
                type="url"
                placeholder="https://meet.google.com/..."
                value={formData.meetingLink}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="notes">Preparation Notes</label>
            <textarea
              id="notes"
              name="notes"
              rows="2"
              placeholder="Topics to review, questions to ask..."
              value={formData.notes}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="outcome">Outcome / Feedback</label>
            <input
              id="outcome"
              name="outcome"
              type="text"
              placeholder="Optional result or feedback"
              value={formData.outcome}
              onChange={handleChange}
            />
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={onClose}
              disabled={isSaving}
            >
              Cancel
            </button>
            <button type="submit" className="add-button" disabled={isSaving}>
              {isSaving
                ? "Saving..."
                : isEditing
                  ? "Update Interview"
                  : "Schedule Interview"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
