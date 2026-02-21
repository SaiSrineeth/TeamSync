import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { TrendingUp, Users, FolderKanban, Calendar, Clock, Zap } from "lucide-react";

const SKILL_DATA = [
    { skill: "React", demand: 88, count: 42 },
    { skill: "Machine Learning", demand: 82, count: 38 },
    { skill: "Flutter", demand: 75, count: 34 },
    { skill: "Python", demand: 70, count: 31 },
    { skill: "UI/UX Design", demand: 65, count: 28 },
    { skill: "Node.js", demand: 60, count: 25 },
    { skill: "Arduino/IoT", demand: 55, count: 22 },
    { skill: "TypeScript", demand: 48, count: 19 },
];

export default function CampusPulsePage({ subPage }) {
    const [events, setEvents] = useState([]);
    const [stats, setStats] = useState({ projects: 0, teams: 0 });

    useEffect(() => {
        fetchStats();
        fetchEvents();
    }, []);

    async function fetchStats() {
        const { count: pCount } = await supabase.from("projects").select("*", { count: "exact", head: true });
        const { count: tCount } = await supabase.from("teams").select("*", { count: "exact", head: true });
        setStats({ projects: pCount || 0, teams: tCount || 0 });
    }

    async function fetchEvents() {
        const { data } = await supabase.from("events").select("*").order("date", { ascending: true }).limit(10);
        setEvents(data || []);
    }

    function SkillBar({ skill, demand, count }) {
        return (
            <div style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--text-primary)" }}>{skill}</span>
                    <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{count} projects need this</span>
                </div>
                <div style={{ background: "var(--bg-card2)", borderRadius: 99, height: 6, overflow: "hidden" }}>
                    <div style={{
                        height: "100%",
                        width: `${demand}%`,
                        background: "linear-gradient(90deg, var(--blue-500), var(--cyan-400))",
                        borderRadius: 99,
                        transition: "width 1s ease"
                    }} />
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 3 }}>
                    <span className="tag tag-blue" style={{ fontSize: "0.7rem", padding: "2px 8px" }}>{demand}% demand</span>
                </div>
            </div>
        );
    }

    return (
        <div className="page-body">
            {subPage === "campus-skills" && (
                <>
                    <div className="page-header">
                        <div className="page-title"><TrendingUp size={22} style={{ display: "inline", marginRight: 8, color: "var(--cyan-400)" }} />Most Needed Skills</div>
                        <p className="page-subtitle">Skills most in demand across all active projects this week</p>
                    </div>
                    <div className="card anim-fadeup">
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
                            <Zap size={16} color="var(--cyan-400)" />
                            <span style={{ fontSize: "0.82rem", color: "var(--cyan-400)", fontWeight: 500 }}>Live demand index — updated weekly</span>
                        </div>
                        {SKILL_DATA.map(d => <SkillBar key={d.skill} {...d} />)}
                    </div>
                </>
            )}

            {subPage === "campus-stats" && (
                <>
                    <div className="page-header">
                        <div className="page-title"><Users size={22} style={{ display: "inline", marginRight: 8, color: "var(--purple-400)" }} />Campus Stats This Week</div>
                        <p className="page-subtitle">Real-time overview of campus project activity</p>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 16, marginBottom: 28 }}>
                        {[
                            { label: "Projects Active", value: stats.projects, icon: FolderKanban, color: "var(--blue-400)", bg: "rgba(37,99,235,0.12)" },
                            { label: "Teams Formed", value: stats.teams, icon: Users, color: "var(--purple-400)", bg: "rgba(139,92,246,0.12)" },
                            { label: "Join Requests", value: 24, icon: TrendingUp, color: "var(--cyan-400)", bg: "rgba(6,182,212,0.1)" },
                            { label: "New Members", value: 38, icon: Zap, color: "var(--green-400)", bg: "rgba(74,222,128,0.1)" },
                        ].map(({ label, value, icon: Icon, color, bg }) => (
                            <div key={label} className="stat-card anim-fadeup">
                                <div className="stat-icon" style={{ background: bg }}>
                                    <Icon size={20} color={color} />
                                </div>
                                <div className="stat-value">{value}</div>
                                <div className="stat-label">{label}</div>
                            </div>
                        ))}
                    </div>

                    {/* Activity feed */}
                    <div className="card">
                        <h3 style={{ fontWeight: 600, marginBottom: 16, fontSize: "0.95rem", color: "var(--text-primary)" }}>Recent Activity</h3>
                        {[
                            { text: "Team 'NexGen' formed for IoT Smart Campus project", time: "2h ago", color: "var(--blue-400)" },
                            { text: "New project 'AI Attendance System' posted", time: "4h ago", color: "var(--cyan-400)" },
                            { text: "Riya G. joined 'E-Waste Tracker' team", time: "6h ago", color: "var(--purple-400)" },
                            { text: "Hackathon deadline reminder: TechFest 2025", time: "8h ago", color: "var(--yellow-400)" },
                        ].map((item, i) => (
                            <div key={i} style={{ display: "flex", gap: 12, padding: "12px 0", borderBottom: i < 3 ? "1px solid var(--border)" : "none", alignItems: "flex-start" }}>
                                <div className="notif-dot" style={{ marginTop: 5, background: item.color }} />
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontSize: "0.875rem", color: "var(--text-primary)" }}>{item.text}</div>
                                    <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 2 }}>{item.time}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {subPage === "campus-events" && (
                <>
                    <div className="page-header">
                        <div className="page-title"><Calendar size={22} style={{ display: "inline", marginRight: 8, color: "var(--yellow-400)" }} />Upcoming Tech Events</div>
                        <p className="page-subtitle">Hackathons, workshops, and deadlines happening at your campus</p>
                    </div>

                    {events.length === 0 ? (
                        <>
                            {/* Default cards if no events */}
                            {[
                                { name: "TechFest 2025 Hackathon", date: "Feb 28, 2025", type: "Hackathon", org: "CSE Dept", days: 7 },
                                { name: "AI/ML Workshop", date: "Mar 5, 2025", type: "Workshop", org: "AIML Club", days: 12 },
                                { name: "CodeSprint Sprint", date: "Mar 12, 2025", type: "Competition", org: "IEEE", days: 19 },
                                { name: "IoT Expo", date: "Mar 20, 2025", type: "Expo", org: "ECE Dept", days: 27 },
                            ].map((ev, i) => (
                                <div key={i} className="card" style={{ marginBottom: 12, display: "flex", gap: 16, alignItems: "center" }}>
                                    <div style={{
                                        width: 56, height: 56, borderRadius: 12,
                                        background: "linear-gradient(135deg, var(--blue-600), var(--blue-700))",
                                        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flexShrink: 0
                                    }}>
                                        <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "1.2rem", fontWeight: 800, color: "#fff" }}>{ev.days}</span>
                                        <span style={{ fontSize: "0.6rem", color: "var(--blue-200)" }}>DAYS</span>
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: 600, color: "var(--text-primary)", marginBottom: 4 }}>{ev.name}</div>
                                        <div style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{ev.org} · {ev.date}</div>
                                    </div>
                                    <span className={`tag ${ev.type === "Hackathon" ? "tag-blue" : ev.type === "Workshop" ? "tag-cyan" : ev.type === "Competition" ? "tag-purple" : "tag-green"}`}>
                                        {ev.type}
                                    </span>
                                    <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: "0.78rem", color: "var(--red-400)" }}>
                                        <Clock size={12} /> {ev.days}d left
                                    </div>
                                </div>
                            ))}
                        </>
                    ) : (
                        events.map(ev => (
                            <div key={ev.id} className="card" style={{ marginBottom: 12 }}>
                                <div style={{ fontWeight: 600, color: "var(--text-primary)", marginBottom: 4 }}>{ev.name}</div>
                                <div style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{ev.organizer} · {ev.date}</div>
                                <p style={{ fontSize: "0.83rem", color: "var(--text-secondary)", marginTop: 6 }}>{ev.description}</p>
                            </div>
                        ))
                    )}
                </>
            )}
        </div>
    );
}
