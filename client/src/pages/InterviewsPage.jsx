export default function InterviewsPage({
  applications,
  onEditApplication,
  onOpenAddModal,
}) {
  const interviews = applications.filter(
    (app) => app.applicationStatus === "Interview"
  );

  return (
    <div>
      <header className="topbar">
        <div>
          <h1>Interviews</h1>
          <p>Track your upcoming and ongoing interview rounds.</p>
        </div>
        <button className="add-button" onClick={onOpenAddModal}>
          + Add Application
        </button>
      </header>

      <section className="applications">
        <div className="section-heading">
          <h2>Scheduled Interviews ({interviews.length})</h2>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Company</th>
                <th>Position</th>
                <th>Location</th>
                <th>Applied Date</th>
                <th>Notes</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {interviews.length === 0 ? (
                <tr>
                  <td colSpan="6">
                    <div className="empty-state">
                      <p>No interviews scheduled yet. Update an application status to "Interview" to see it here.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                interviews.map((app) => (
                  <tr key={app.id}>
                    <td>{app.companyName}</td>
                    <td>{app.jobTitle}</td>
                    <td>{app.jobLocation || "—"}</td>
                    <td>{app.applicationDate}</td>
                    <td>{app.notes || "No notes added"}</td>
                    <td>
                      <button
                        type="button"
                        className="btn-edit"
                        onClick={() => onEditApplication(app)}
                      >
                        Edit
                      </button>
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
