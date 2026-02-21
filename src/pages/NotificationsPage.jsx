import { Bell, UserPlus, CheckCircle, X, Target, Calendar } from "lucide-react";
import { supabase } from "../supabaseClient";
import { useEffect, useState } from "react";

export default function NotificationsPage({ setPage }) {
    const [requests, setRequests] = useState([]);

    useEffect(() => { fetchRequests(); }, []);

    async function fetchRequests() {
        const { data } = await supabase.from("join_requests").select("*").order("created_at", { ascending: false });
        setRequests(data || []);
    }

    async function acceptRequest(r) {
        let { data: team } = await supabase.from("teams").select("*").eq("project_id", r.project_id).single();
        if (!team) {
            const { data: newTeam } = await supabase.from("teams").insert([{ project_id: r.project_id }]).select().single();
            team = newTeam;
        }
        await supabase.from("team_members").insert([{ team_id: team.id, user_id: r.user_id }]);
        await supabase.from("join_requests").update({ status: "accepted" }).eq("id", r.id);
        fetchRequests();
    }

    async function declineRequest(id) {
        await supabase.from("join_requests").update({ status: "declined" }).eq("id", id);
        fetchRequests();
    }

    const defaultNotifs = [
        { id: "n1", type: "invite", text: "Arjun S. invited you to join 'Smart Energy Monitor'", time: "10m ago", color: "var(--blue-400)" },
        { id: "n2", type: "match", text: "You have 4 new AI-matched teammates for your project", time: "1h ago", color: "var(--green-400)" },
        { id: "n3", type: "event", text: "TechFest 2025 registration closes in 3 days!", time: "3h ago", color: "var(--yellow-400)" },
        { id: "n4", type: "team", text: "Priya joined your team 'AI Vision Project'", time: "5h ago", color: "var(--cyan-400)" },
    ];

    const iconMap = { invite: UserPlus, match: Target, event: Calendar, team: Bell };

    return (
        <div className="page-body">
            <div className="page-header">
                <div className="page-title"><Bell size={22} style={{ display: "inline", marginRight: 8, color: "var(--blue-400)" }} />Notifications</div>
                <p className="page-subtitle">Team invites, match alerts, and campus updates</p>
            </div>

            {/* Join Requests */}
            {requests.length > 0 && (
                <div style={{ marginBottom: 24 }}>
                    <h3 style={{ fontWeight: 600, fontSize: "0.875rem", color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12 }}>
                        Join Requests ({requests.length})
                    </h3>
                    {requests.map(r => (
                        <div key={r.id} className="card" style={{ marginBottom: 10, display: "flex", alignItems: "center", gap: 14 }}>
                            <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(37,99,235,0.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                <UserPlus size={18} color="var(--blue-400)" />
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: 600, fontSize: "0.875rem", color: "var(--text-primary)" }}>
                                    Join Request — Project <span style={{ color: "var(--blue-300)" }}>{r.project_id?.slice(0, 8)}</span>
                                </div>
                                <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: 2 }}>User: {r.user_id?.slice(0, 8)}</div>
                            </div>
                            <span className={`tag ${r.status === "accepted" ? "tag-green" : r.status === "declined" ? "tag-red" : "tag-yellow"}`}>
                                {r.status || "pending"}
                            </span>
                            {r.status !== "accepted" && r.status !== "declined" && (
                                <div style={{ display: "flex", gap: 8 }}>
                                    <button className="btn btn-success btn-sm" onClick={() => acceptRequest(r)}><CheckCircle size={13} /> Accept</button>
                                    <button className="btn btn-danger btn-sm" onClick={() => declineRequest(r.id)}><X size={13} /> Decline</button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {/* General Notifications */}
            <h3 style={{ fontWeight: 600, fontSize: "0.875rem", color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12 }}>
                Recent
            </h3>
            {defaultNotifs.map((n, i) => {
                const Icon = iconMap[n.type] || Bell;
                return (
                    <div key={n.id} className="card" style={{ marginBottom: 10, display: "flex", alignItems: "center", gap: 14 }}>
                        <div style={{ width: 40, height: 40, borderRadius: 10, background: `${n.color}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                            <Icon size={18} color={n.color} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <div style={{ fontSize: "0.875rem", color: "var(--text-primary)" }}>{n.text}</div>
                            <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 2 }}>{n.time}</div>
                        </div>
                        {i === 0 && <div className="notif-dot" />}
                    </div>
                );
            })}
        </div>
    );
}
