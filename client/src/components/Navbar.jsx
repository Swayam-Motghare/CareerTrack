const NAV_ITEMS = [
    { id: "dashboard", label: "Dashboard" },
    { id: "applications", label: "Applications" },
    { id: "interviews", label: "Interviews" },
    { id: "settings", label: "Settings" },
];

export default function Navbar({ activePage, onNavigate, profile }) {
    const avatarLetter = (profile?.name || "S").charAt(0).toUpperCase();

    return (
        <aside className="sidebar">
            <h2 className="logo">CareerTrack</h2>

            <nav>
                {NAV_ITEMS.map((item) => (
                    <a
                        key={item.id}
                        href={`#${item.id}`}
                        className={activePage === item.id ? "active" : ""}
                        onClick={(e) => {
                            e.preventDefault();
                            onNavigate(item.id);
                        }}
                    >
                        {item.label}
                    </a>
                ))}
            </nav>

            <div className="profile">
                <div className="avatar">{avatarLetter}</div>
                <div>
                    <h4>{profile?.name || "My Workspace"}</h4>
                    <p>{profile?.role || "Job Seeker"}</p>
                </div>
            </div>
        </aside>
    );
}
