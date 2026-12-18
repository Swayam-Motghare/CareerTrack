export default function InterviewsPage({
  interviews,
  applications,
  onOpenAddInterviewModal,
  onEditInterview,
  onDeleteInterview,
}) {
  const hasApplications = applications.length > 0;
  const scheduledAppIds = new Set(
    interviews.map((interview) => interview.applicationId)
  );
  const pendingScheduling = applications.filter(
    (app) =>
      app.applicationStatus === "Interview" && !scheduledAppIds.has(app.id)
  );

  return (
    <div>
      <header className="topbar">
        <div>
          <h1>Interviews</h1>
          <p>Schedule and track your interview rounds.</p>
        </div>
        <button
          className="add-button"
          onClick={() => onOpenAddInterviewModal("")}
          disabled={!hasApplications}
          title={
            hasApplications
              ? "Schedule a new interview"
              : "Add an application first before scheduling an interview"
          }
        >
          + Schedule Interview
        </button>
      </header>

      {pendingScheduling.length > 0 && (
        <section className="applications" style={{ marginBottom: "20px" }}>
          <div className="section-heading">
            <h2>Pending Scheduling ({pendingScheduling.length})</h2>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Position</th>
                  <th>Applied Date</th>
                  <th>Location</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pendingScheduling.map((app) => (
                  <tr key={app.id}>
                    <td data-label="Company">{app.companyName}</td>
                    <td data-label="Position">{app.jobTitle}</td>
                    <td data-label="Applied Date">{app.applicationDate}</td>
                    <td data-label="Location">{app.jobLocation || "—"}</td>
                    <td data-label="Actions">
                      <button
                        type="button"
                        className="add-button"
                        onClick={() => onOpenAddInterviewModal(app.id)}
                      >
                        Schedule Interview
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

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
                <th>Round</th>
                <th>Date & Time</th>
                <th>Type</th>
                <th>Status</th>
                <th>Meeting Link</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {interviews.length === 0 ? (
                <tr>
                  <td colSpan="8">
                    <div className="empty-state">
                      <p>
                        {hasApplications
                          ? 'No interviews scheduled yet. Click "+ Schedule Interview" to add one.'
                          : "Add an application first to schedule an interview."}
                      </p>
                      {hasApplications && (
                        <button
                          type="button"
                          className="add-button"
                          onClick={() => onOpenAddInterviewModal("")}
                        >
                          + Schedule Interview
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                interviews.map((interview) => (
                  <tr key={interview.id}>
                    <td data-label="Company">{interview.companyName || "—"}</td>
                    <td data-label="Position">{interview.jobTitle || "—"}</td>
                    <td data-label="Round">{interview.interviewRound}</td>
                    <td data-label="Date & Time">
                      {interview.interviewDate} {interview.interviewTime}
                    </td>
                    <td data-label="Type">{interview.interviewType}</td>
                    <td data-label="Status">
                      <span
                        className={`status ${interview.interviewStatus.toLowerCase()}`}
                      >
                        {interview.interviewStatus}
                      </span>
                    </td>
                    <td data-label="Meeting Link">
                      {interview.meetingLink ? (
                        <a
                          href={interview.meetingLink}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Join
                        </a>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td data-label="Actions">
                      <div className="action-buttons">
                        <button
                          type="button"
                          className="btn-edit"
                          onClick={() => onEditInterview(interview)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn-delete"
                          onClick={() => onDeleteInterview(interview.id)}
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
