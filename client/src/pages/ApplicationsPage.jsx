import { useState } from "react";

export default function ApplicationsPage({
  applications,
  onOpenAddModal,
  onEditApplication,
  onDeleteApplication,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.jobTitle.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "All" || app.applicationStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      <header className="topbar">
        <div>
          <h1>Applications</h1>
          <p>Manage all your job applications in one place.</p>
        </div>
        <button className="add-button" onClick={onOpenAddModal}>
          + Add Application
        </button>
      </header>

      <section className="applications">
        <div className="section-heading">
          <h2>All Applications ({filteredApplications.length})</h2>
          <div className="table-controls">
            <input
              type="text"
              className="search-input"
              placeholder="Search company or position..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <select
              className="filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Applied">Applied</option>
              <option value="Assessment">Assessment</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
              <option value="Withdrawn">Withdrawn</option>
            </select>
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Company</th>
                <th>Position</th>
                <th>Location</th>
                <th>Work Mode</th>
                <th>Applied Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredApplications.length === 0 ? (
                <tr>
                  <td colSpan="7">
                    {applications.length === 0 ? (
                      <div className="empty-state">
                        <p>No applications yet.</p>
                        <button
                          type="button"
                          className="add-button"
                          onClick={onOpenAddModal}
                        >
                          + Add Application
                        </button>
                      </div>
                    ) : (
                      <div className="empty-state">
                        <p>No matching applications found.</p>
                      </div>
                    )}
                  </td>
                </tr>
              ) : (
                filteredApplications.map((app) => (
                  <tr key={app.id}>
                    <td data-label="Company">{app.companyName}</td>
                    <td data-label="Position">{app.jobTitle}</td>
                    <td data-label="Location">{app.jobLocation || "—"}</td>
                    <td data-label="Work Mode">{app.workMode || "—"}</td>
                    <td data-label="Applied Date">{app.applicationDate}</td>
                    <td data-label="Status">
                      <span
                        className={`status ${app.applicationStatus.toLowerCase()}`}
                      >
                        {app.applicationStatus}
                      </span>
                    </td>
                    <td data-label="Actions">
                      <div className="action-buttons">
                        <button
                          type="button"
                          className="btn-edit"
                          onClick={() => onEditApplication(app)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn-delete"
                          onClick={() => onDeleteApplication(app.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
