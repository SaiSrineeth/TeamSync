import { useState } from "react";
import {
  FolderKanban, Zap, Users, Target, Bell,
  ChevronDown, ChevronRight, Clock, Archive,
  Compass, BarChart2, Calendar, MessageSquare,
  CheckSquare, Video, Link2, Sparkles, Home
} from "lucide-react";
import ProfileBar from "./ProfileBar";

export default function Sidebar({ activePage, setPage, user }) {
  const [openSections, setOpenSections] = useState({
    projects: true,
    campus: false,
    team: false,
  });

  function toggleSection(key) {
    setOpenSections(p => ({ ...p, [key]: !p[key] }));
  }

  function NavItem({ icon: Icon, label, page, badge }) {
    const isActive = activePage === page;
    return (
      <button
        className={`nav-item ${isActive ? "active" : ""}`}
        onClick={() => setPage(page)}
      >
        <Icon className="nav-icon" size={17} />
        <span style={{ flex: 1, textAlign: "left" }}>{label}</span>
        {badge && <span className="nav-badge">{badge}</span>}
      </button>
    );
  }

  function NavSection({ id, icon: Icon, label, children }) {
    const open = openSections[id];
    return (
      <div style={{ marginBottom: 4 }}>
        <button
          className="nav-item"
          onClick={() => toggleSection(id)}
          style={{ justifyContent: "space-between" }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Icon size={17} />
            {label}
          </span>
          {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        </button>
        {open && (
          <div className="nav-sub-items">
            {children}
          </div>
        )}
      </div>
    );
  }

  function SubItem({ icon: Icon, label, page }) {
    const isActive = activePage === page;
    return (
      <button
        className={`nav-sub-item ${isActive ? "active" : ""}`}
        onClick={() => setPage(page)}
      >
        {Icon && <Icon size={14} />}
        {label}
      </button>
    );
  }

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-text">⚡ TeamSync</div>
        <div className="logo-sub">CAMPUS COLLABORATION PLATFORM</div>
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        <NavItem icon={Home} label="Home" page="home" />

        <div className="nav-section-label" style={{ marginTop: 8 }}>Core</div>

        {/* Projects */}
        <NavSection id="projects" icon={FolderKanban} label="Projects">
          <SubItem icon={Clock} label="Ongoing" page="projects-ongoing" />
          <SubItem icon={Archive} label="Past" page="projects-past" />
          <SubItem icon={Compass} label="Explore" page="projects-explore" />
        </NavSection>

        {/* Campus Pulse */}
        <NavSection id="campus" icon={Zap} label="Campus Pulse">
          <SubItem icon={BarChart2} label="Skill Trends" page="campus-skills" />
          <SubItem icon={Users} label="Stats This Week" page="campus-stats" />
          <SubItem icon={Calendar} label="Upcoming Events" page="campus-events" />
        </NavSection>

        {/* Team Room */}
        <NavSection id="team" icon={Users} label="Team Room">
          <SubItem icon={MessageSquare} label="Chat" page="team-chat" />
          <SubItem icon={CheckSquare} label="Tasks" page="team-tasks" />
          <SubItem icon={Video} label="Meetups" page="team-meetups" />
          <SubItem icon={Link2} label="Pinned Links" page="team-pins" />
        </NavSection>

        {/* Match Results */}
        <NavItem icon={Target} label="Match Results" page="match" />

        {/* Initiate Project */}
        <NavItem icon={Sparkles} label="Initiate Project" page="initiate" />

        {/* Notifications */}
        <NavItem icon={Bell} label="Notifications" page="notifications" badge="3" />
      </nav>

      {/* Profile Bar */}
      <ProfileBar user={user} setPage={setPage} />
    </aside>
  );
}
