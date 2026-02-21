import { Settings, LogOut } from "lucide-react";

export default function ProfileBar({ user, setPage }) {
    const name = user?.user_metadata?.name || user?.email?.split("@")[0] || "User";
    const initials = name.slice(0, 2).toUpperCase();

    return (
        <div
            className="profile-bar"
            onClick={() => setPage("profile-view")}
            title="View Profile"
        >
            <div className="profile-avatar">{initials}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
                <div className="profile-bar-name">{name}</div>
                <div className="profile-bar-role">Student · CollegeSync</div>
            </div>
            <Settings size={15} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
        </div>
    );
}
