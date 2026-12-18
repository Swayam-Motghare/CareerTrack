import { useState, useEffect } from "react";

const INITIAL_FORM = {
  companyName: "",
  jobTitle: "",
  applicationDate: new Date().toISOString().split("T")[0],
  applicationStatus: "Applied",
  jobLocation: "",
  workMode: "Remote",
  notes: "",
};

export default function ApplicationModal({
  isOpen,
  onClose,
  onSaveApplication,
  editingApplication,
}) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (editingApplication) {
      setFormData({
        companyName: editingApplication.companyName || "",
        jobTitle: editingApplication.jobTitle || "",
        applicationDate:
          editingApplication.applicationDate ||
          new Date().toISOString().split("T")[0],
        applicationStatus: editingApplication.applicationStatus || "Applied",
        jobLocation: editingApplication.jobLocation || "",
        workMode: editingApplication.workMode || "Remote",
        notes: editingApplication.notes || "",
      });
    } else {
      setFormData(INITIAL_FORM);
    }
    setError("");
    setIsSaving(false);
  }, [editingApplication, isOpen]);

  if (!isOpen) return null;

  const isEditing = Boolean(editingApplication);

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

    if (!formData.companyName.trim() || !formData.jobTitle.trim()) {
      setError("Company name and job title are required.");
      return;
    }

    setError("");
    setIsSaving(true);

    try {
      await onSaveApplication({
        ...formData,
        companyName: formData.companyName.trim(),
        jobTitle: formData.jobTitle.trim(),
        jobLocation: formData.jobLocation.trim(),
        notes: formData.notes.trim(),
      });

      setFormData(INITIAL_FORM);
      onClose();
    } catch (err) {
      setError(err.message || "Failed to save application. Please try again.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEditing ? "Edit Application" : "Add Application"}</h2>
          <button type="button" className="modal-close" onClick={onClose}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {error && <p className="form-error">{error}</p>}

          <div className="form-group">
            <label htmlFor="companyName">Company Name *</label>
            <input
              id="companyName"
              name="companyName"
              type="text"
              placeholder="e.g. Google"
              value={formData.companyName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="jobTitle">Position / Job Title *</label>
            <input
              id="jobTitle"
              name="jobTitle"
              type="text"
              placeholder="e.g. Frontend Developer"
              value={formData.jobTitle}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="applicationDate">Applied Date</label>
              <input
                id="applicationDate"
                name="applicationDate"
                type="date"
                value={formData.applicationDate}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="applicationStatus">Status</label>
              <select
                id="applicationStatus"
                name="applicationStatus"
                value={formData.applicationStatus}
                onChange={handleChange}
              >
                <option value="Applied">Applied</option>
                <option value="Assessment">Assessment</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
                <option value="Withdrawn">Withdrawn</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="jobLocation">Location</label>
              <input
                id="jobLocation"
                name="jobLocation"
                type="text"
                placeholder="e.g. Bengaluru"
                value={formData.jobLocation}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="workMode">Work Mode</label>
              <select
                id="workMode"
                name="workMode"
                value={formData.workMode}
                onChange={handleChange}
              >
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="notes">Notes</label>
            <textarea
              id="notes"
              name="notes"
              rows="3"
              placeholder="Optional notes, referral, or interview details..."
              value={formData.notes}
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
                  ? "Update Application"
                  : "Save Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
