export default function Navbar() {
    return (
        <aside className="sidebar">
            <h2 className="logo">CareerTrack</h2>

            <nav>
                <a className="active" href="#">Dashboard</a>
                <a href="#">Applications</a>
                <a href="#">Interviews</a>
                <a href="#">Settings</a>
            </nav>

            <div className="profile">
                <div className="avatar">S</div>
                <div>
                    <h4>My Workspace</h4>
                    <p>Job Seeker</p>
                </div>
            </div>
        </aside>
    )
}