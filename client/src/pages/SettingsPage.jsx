import { useState } from "react";

export default function SettingsPage({ profile, onUpdateProfile }) {
  const [name, setName] = useState(profile.name);
  const [role, setRole] = useState(profile.role);
  const [saved, setSaved] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    onUpdateProfile({
      name: name.trim() || "My Workspace",
      role: role.trim() || "Job Seeker",
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div>
      <header className="topbar">
        <div>
          <h1>Settings</h1>
          <p>Customize your CareerTrack workspace profile.</p>
        </div>
      </header>

      <section className="applications">
        <div className="section-heading">
          <h2>Workspace Profile</h2>
        </div>

        <form onSubmit={handleSubmit} className="modal-form" style={{ maxWidth: "420px" }}>
          <div className="form-group">
            <label htmlFor="profileName">Display Name</label>
            <input
              id="profileName"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="profileRole">Target Role / Title</label>
            <input
              id="profileRole"
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />
          </div>

          <div className="modal-actions" style={{ justifyContent: "flex-start" }}>
            <button type="submit" className="add-button">
              Save Changes
            </button>
            {saved && <span style={{ alignSelf: "center", color: "var(--primary)", fontWeight: 600 }}>Saved!</span>}
          </div>
        </form>
      </section>
    </div>
  );
}
