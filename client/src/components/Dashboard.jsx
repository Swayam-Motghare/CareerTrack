export default function Dashboard() {
    return (
        <div>
            <header className="topbar">
                <div>
                    <h1>Dashboard</h1>
                    <p>Track your career opportunities in one place.</p>
                </div>
                <button className="add-button">
                    + Add Application
                </button>
            </header>

            <section className="stats">
                <div className="stat-card">
                    <p>Total Applications</p>
                    <h2>24</h2>
                </div>
                <div className="stat-card">
                    <p>Interviews</p>
                    <h2>5</h2>
                </div>
                <div className="stat-card">
                    <p>Offers</p>
                    <h2>2</h2>
                </div>
                <div className="stat-card">
                    <p>Rejected</p>
                    <h2>4</h2>
                </div>
            </section>

            <section className="applications">
                <div className="section-heading">
                    <h2>Recent Applications</h2>
                    <button>View All</button>
                </div>

                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Company</th>
                                <th>Position</th>
                                <th>Applied Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Google</td>
                                <td>Frontend Developer</td>
                                <td>12 Dec 2026</td>
                                <td><span className="status interview">Interview</span></td>
                            </tr>
                            <tr>
                                <td>Infosys</td>
                                <td>Software Developer</td>
                                <td>10 Dec 2026</td>
                                <td><span className="status applied">Applied</span></td>
                            </tr>
                            <tr>
                                <td>TCS</td>
                                <td>Software Engineer</td>
                                <td>08 Dec 2026</td>
                                <td><span className="status assessment">Assessment</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    )
}