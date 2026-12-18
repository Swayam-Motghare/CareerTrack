import { useState } from "react";

export default function Dashboard({
    applications,
    onOpenAddModal,
    onEditApplication,
    onDeleteApplication,
}) {
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    const totalApplications = applications.length;
    const interviewsCount = applications.filter(
        (app) => app.applicationStatus === "Interview"
    ).length;
    const offersCount = applications.filter(
        (app) => app.applicationStatus === "Offer"
    ).length;
    const rejectedCount = applications.filter(
        (app) => app.applicationStatus === "Rejected"
    ).length;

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
                    <h1>Dashboard</h1>
                    <p>Track your career opportunities in one place.</p>
                </div>
                <button className="add-button" onClick={onOpenAddModal}>
                    + Add Application
                </button>
            </header>

            <section className="stats">
                <div className="stat-card">
                    <p>Total Applications</p>
                    <h2>{totalApplications}</h2>
                </div>
                <div className="stat-card">
                    <p>Interviews</p>
                    <h2>{interviewsCount}</h2>
                </div>
                <div className="stat-card">
                    <p>Offers</p>
                    <h2>{offersCount}</h2>
                </div>
                <div className="stat-card">
                    <p>Rejected</p>
                    <h2>{rejectedCount}</h2>
                </div>
            </section>

            <section className="applications">
                <div className="section-heading">
                    <h2>Recent Applications</h2>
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
                                <th>Applied Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredApplications.length === 0 ? (
                                <tr>
                                    <td colSpan="5">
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
