import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { Plus, Clock, Archive, Compass, Users, ArrowRight, Sparkles } from "lucide-react";

export default function ProjectsPage({ subPage, setPage, user }) {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => { fetchProjects(); }, []);

    async function fetchProjects() {
        setLoading(true);
        const { data } = await supabase.from("projects").select("*");
        setProjects(data || []);
        setLoading(false);
    }

    async function joinProject(projectId) {
        const { data: ud } = await supabase.auth.getUser();
        if (!ud?.user) return;
        const { error } = await supabase.from("join_requests").insert([{ user_id: ud.user.id, project_id: projectId }]);
        if (!error) { alert("Join request sent! 🎉"); }
        else alert(error.message);
    }

    // fake filter for UI (backend would have status field)
    const ongoing = projects.filter((_, i) => i % 2 === 0);
    const past = projects.filter((_, i) => i % 2 !== 0);
    const explore = projects;

    const list = subPage === "projects-ongoing" ? ongoing
        : subPage === "projects-past" ? past
            : explore;

    const PHASE_COLORS = {
        Design: "tag-purple", Coding: "tag-blue", Testing: "tag-cyan",
        Simulation: "tag-yellow", Fabrication: "tag-green", Documentation: "tag-green"
    };

    return (
        <div className="page-body">
            {/* Header */}
            <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                    <div className="page-title">
                        {subPage === "projects-ongoing" && <><Clock size={22} style={{ display: "inline", marginRight: 8, color: "var(--blue-400)" }} />Ongoing Projects</>}
                        {subPage === "projects-past" && <><Archive size={22} style={{ display: "inline", marginRight: 8, color: "var(--text-muted)" }} />Past Projects</>}
                        {subPage === "projects-explore" && <><Compass size={22} style={{ display: "inline", marginRight: 8, color: "var(--cyan-400)" }} />Explore Projects</>}
                    </div>
                    <p className="page-subtitle">
                        {subPage === "projects-explore" ? "Discover projects and send join requests" : "Projects you're part of"}
                    </p>
                </div>
                <button className="btn btn-primary" onClick={() => setPage("initiate")}>
                    <Plus size={16} /> New Project
                </button>
            </div>

            {/* Counts */}
            <div style={{ display: "flex", gap: 16, marginBottom: 28 }}>
                {[
                    { label: "Ongoing", count: ongoing.length, icon: Clock, page: "projects-ongoing", color: "var(--blue-400)" },
                    { label: "Past", count: past.length, icon: Archive, page: "projects-past", color: "var(--text-muted)" },
                    { label: "Explore", count: explore.length, icon: Compass, page: "projects-explore", color: "var(--cyan-400)" },
                ].map(({ label, count, icon: Icon, page, color }) => (
                    <button
                        key={label}
                        onClick={() => setPage(page)}
                        className={`card ${subPage === page ? "card-glow" : ""}`}
                        style={{ flex: 1, cursor: "pointer", textAlign: "left", border: subPage === page ? `1px solid ${color}33` : undefined }}
                    >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <div>
                                <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--text-primary)", fontFamily: "'Space Grotesk',sans-serif" }}>{count}</div>
                                <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: 2 }}>{label}</div>
                            </div>
                            <Icon size={20} color={color} />
                        </div>
                    </button>
                ))}
            </div>

            {/* Project Cards */}
            {loading ? (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 20 }}>
                    {[1, 2, 3].map(i => <div key={i} className="skeleton" style={{ height: 180, borderRadius: 12 }} />)}
                </div>
            ) : list.length === 0 ? (
                <div className="empty-state">
                    <Sparkles size={40} />
                    <p style={{ marginTop: 8 }}>No projects here yet.</p>
                    <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => setPage("initiate")}>
                        Start a Project
                    </button>
                </div>
            ) : (
                <div className="card-grid">
                    {list.map(p => (
                        <div key={p.id} className="card" style={{ cursor: "default" }}>
                            {/* Top row */}
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                                <span className="tag tag-blue">{p.project_type || "Hybrid"}</span>
                                <span style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>ID: {p.id?.slice(0, 8)}</span>
                            </div>

                            <h3 style={{ fontWeight: 700, fontSize: "1rem", color: "var(--text-primary)", marginBottom: 6 }}>{p.title}</h3>
                            <p style={{ fontSize: "0.83rem", color: "var(--text-muted)", lineHeight: 1.6, marginBottom: 14, minHeight: 40 }}>
                                {p.description || "No description provided."}
                            </p>

                            {/* Phases */}
                            {p.required_phases?.length > 0 && (
                                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
                                    {p.required_phases.map(ph => (
                                        <span key={ph} className={`tag ${PHASE_COLORS[ph] || "tag-blue"}`}>{ph}</span>
                                    ))}
                                </div>
                            )}

                            {/* Skills */}
                            {p.required_skills?.length > 0 && (
                                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
                                    {p.required_skills.map(s => (
                                        <span key={s} className="tag tag-cyan">{s}</span>
                                    ))}
                                </div>
                            )}

                            <div style={{ display: "flex", gap: 8, marginTop: "auto" }}>
                                {subPage !== "projects-past" && (
                                    <button className="btn btn-primary btn-sm" style={{ flex: 1, justifyContent: "center" }} onClick={() => joinProject(p.id)}>
                                        <Users size={13} /> Join
                                    </button>
                                )}
                                <button className="btn btn-secondary btn-sm">
                                    Details <ArrowRight size={13} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
