import { Bell, Search } from "lucide-react";

const PAGE_TITLES = {
    home: "Home",
    "projects-ongoing": "Ongoing Projects",
    "projects-past": "Past Projects",
    "projects-explore": "Explore Projects",
    "campus-skills": "Skill Trends",
    "campus-stats": "Campus Stats",
    "campus-events": "Upcoming Events",
    "team-chat": "Team Chat",
    "team-tasks": "Team Tasks",
    "team-meetups": "Meetups",
    "team-pins": "Pinned Links",
    match: "Match Results",
    initiate: "Initiate Project",
    notifications: "Notifications",
    "profile-view": "My Profile",
};

export default function TopBar({ activePage, setPage }) {
    const title = PAGE_TITLES[activePage] || "TeamSync";

    return (
        <header className="topbar">
            <div className="topbar-title">{title}</div>
            <div className="topbar-actions">
                <button className="btn btn-ghost btn-icon" title="Search">
                    <Search size={18} />
                </button>
                <button
                    className="btn btn-ghost btn-icon"
                    title="Notifications"
                    onClick={() => setPage("notifications")}
                    style={{ position: "relative" }}
                >
                    <Bell size={18} />
                    <span style={{
                        position: "absolute", top: 6, right: 6,
                        width: 8, height: 8,
                        background: "var(--blue-400)",
                        borderRadius: "50%",
                        border: "2px solid var(--bg-base)"
                    }} />
                </button>
            </div>
        </header>
    );
}
