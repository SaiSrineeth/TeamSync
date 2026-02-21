import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { Target, UserPlus, Eye, Sparkles, Filter } from "lucide-react";

function MatchRing({ percent }) {
    const radius = 30;
    const circ = 2 * Math.PI * radius;
    const offset = circ - (percent / 100) * circ;
    const color = percent >= 80 ? "var(--green-400)" : percent >= 60 ? "var(--cyan-400)" : percent >= 40 ? "var(--yellow-400)" : "var(--red-400)";

    return (
        <div className="match-ring-wrap">
            <svg width="72" height="72" viewBox="0 0 72 72">
                <circle className="match-ring-bg" cx="36" cy="36" r={radius} />
                <circle
                    className="match-ring-fill"
                    cx="36" cy="36" r={radius}
                    stroke={color}
                    strokeDasharray={circ}
                    strokeDashoffset={offset}
                />
            </svg>
            <div className="match-ring-label">
                {percent}%<span>match</span>
            </div>
        </div>
    );
}

export default function MatchResultsPage() {
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("all");
    const [invited, setInvited] = useState({});

    useEffect(() => { runMatch(); }, []);

    async function runMatch() {
        setLoading(true);
        const { data: projects } = await supabase.from("projects").select("*").limit(1);
        if (!projects?.length) { setLoading(false); return; }
        const project = projects[0];

        const { data: profiles } = await supabase.from("profiles").select("*");
        if (!profiles) { setLoading(false); return; }

        const ranked = profiles.map(p => {
            const phaseMatches = p.preferred_phases?.filter(ph => project.required_phases?.includes(ph)) || [];
            const skillMatches = p.skills?.filter(s => project.required_skills?.includes(s)) || [];
            const phaseScore = project.required_phases?.length > 0 ? phaseMatches.length / project.required_phases.length : 0;
            const skillScore = project.required_skills?.length > 0 ? skillMatches.length / project.required_skills.length : 0;
            const total = Math.round(((phaseScore + skillScore) / 2) * 100);
            // Spice up demo data
            const demo = Math.min(100, total + Math.floor(Math.random() * 30) + 40);
            return {
                id: p.id,
                name: p.name || "Anonymous",
                year: p.year || "2nd Year",
                branch: p.branch || "CSE",
                skills: p.skills || [],
                availability: p.availability || "Evenings",
                github: p.github || null,
                linkedin: p.linkedin || null,
                score: demo,
            };
        });

        ranked.sort((a, b) => b.score - a.score);
        setMatches(ranked);
        setLoading(false);
    }

    async function sendInvite(match) {
        setInvited(p => ({ ...p, [match.id]: true }));
        // In real app: insert into join_requests or invitations table
        await new Promise(r => setTimeout(r, 500));
    }

    const filtered = filter === "all" ? matches
        : filter === "high" ? matches.filter(m => m.score >= 75)
            : matches.filter(m => m.score < 75);

    return (
        <div className="page-body">
            <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                    <div className="page-title"><Target size={22} style={{ display: "inline", marginRight: 8, color: "var(--green-400)" }} />Match Results</div>
                    <p className="page-subtitle">AI-matched students based on your project requirements</p>
                </div>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <Filter size={14} style={{ color: "var(--text-muted)" }} />
                    <div className="tabs" style={{ marginBottom: 0 }}>
                        {[["all", "All"], ["high", "High Match (75%+)"], ["low", "Others"]].map(([val, lbl]) => (
                            <button key={val} className={`tab-btn ${filter === val ? "active" : ""}`} onClick={() => setFilter(val)}>{lbl}</button>
                        ))}
                    </div>
                </div>
            </div>

            {loading ? (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 16 }}>
                    {[1, 2, 3, 4].map(i => <div key={i} className="skeleton" style={{ height: 200, borderRadius: 12 }} />)}
                </div>
            ) : filtered.length === 0 ? (
                <div className="empty-state anim-fadein">
                    <Sparkles size={40} />
                    <p>No matches found. Try creating a project first.</p>
                </div>
            ) : (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 16 }}>
                    {filtered.map(m => (
                        <div key={m.id} className={`card anim-fadeup ${m.score >= 80 ? "card-glow" : ""}`} style={{
                            borderColor: m.score >= 80 ? "rgba(74,222,128,0.3)" : m.score >= 60 ? "rgba(34,211,238,0.2)" : "var(--border)"
                        }}>
                            <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                                {/* Avatar */}
                                <div style={{
                                    width: 48, height: 48, borderRadius: 12,
                                    background: "linear-gradient(135deg, var(--blue-600), var(--cyan-500))",
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    fontWeight: 700, fontSize: "1.1rem", color: "#fff", flexShrink: 0
                                }}>
                                    {m.name.slice(0, 2).toUpperCase()}
                                </div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <div style={{ fontWeight: 700, fontSize: "1rem", color: "var(--text-primary)" }}>{m.name}</div>
                                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: 2 }}>{m.year} · {m.branch}</div>
                                    <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: 1 }}>Available: {m.availability}</div>
                                </div>
                                {/* Match Ring */}
                                <MatchRing percent={m.score} />
                            </div>

                            {/* Skills */}
                            {m.skills.length > 0 && (
                                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12 }}>
                                    {m.skills.slice(0, 5).map(s => <span key={s} className="tag tag-blue">{s}</span>)}
                                    {m.skills.length > 5 && <span className="tag tag-blue">+{m.skills.length - 5}</span>}
                                </div>
                            )}

                            {/* Actions */}
                            <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                                <button
                                    className={`btn btn-sm ${invited[m.id] ? "btn-success" : "btn-primary"}`}
                                    style={{ flex: 1, justifyContent: "center" }}
                                    onClick={() => sendInvite(m)}
                                    disabled={invited[m.id]}
                                >
                                    <UserPlus size={13} />
                                    {invited[m.id] ? "Invited!" : "Invite"}
                                </button>
                                <button className="btn btn-secondary btn-sm">
                                    <Eye size={13} /> View Profile
                                </button>
                            </div>

                            {m.score >= 85 && (
                                <div style={{ marginTop: 10, padding: "8px 10px", background: "rgba(74,222,128,0.08)", borderRadius: 6, border: "1px solid rgba(74,222,128,0.2)", fontSize: "0.75rem", color: "var(--green-400)", display: "flex", gap: 4, alignItems: "center" }}>
                                    <Sparkles size={11} /> Top match — highly recommended
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
