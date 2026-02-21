import { useState } from "react";
import { supabase } from "../supabaseClient";
import { Sparkles, Plus, X, Target } from "lucide-react";

const PHASES = ["Design", "Simulation", "Fabrication", "Coding", "Testing", "Documentation"];
const SKILL_OPTIONS = ["React", "Node.js", "Python", "Flutter", "ML", "UI/UX Design", "Arduino", "IoT", "Java", "TypeScript", "Docker", "Figma", "C++", "Embedded Systems" , "VLSI", "Signal Processing" ,"Micro Controllers", "AUTOCAD" , "Surveying"];
const TYPES = ["Hybrid", "Software", "Hardware", "Research", "Design"];

export default function InitiateProjectPage({ setPage }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [phases, setPhases] = useState([]);
    const [skills, setSkills] = useState([]);
    const [skillInput, setSkillInput] = useState("");
    const [projectType, setProjectType] = useState("Hybrid");
    const [teamSize, setTeamSize] = useState("3-5");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [done, setDone] = useState(false);

    function togglePhase(p) { setPhases(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]); }
    function addSkill(s) {
        const t = s.trim();
        if (t && !skills.includes(t)) setSkills(p => [...p, t]);
        setSkillInput("");
    }
    function removeSkill(s) { setSkills(p => p.filter(x => x !== s)); }

    async function createProject() {
        if (!title.trim()) { setError("Project title is required."); return; }
        if (phases.length === 0) { setError("Select at least one build phase."); return; }
        setLoading(true); setError("");
        const { data: ud } = await supabase.auth.getUser();
        const user = ud?.user;
        if (!user) { setError("Please login first."); setLoading(false); return; }

        const { error: err } = await supabase.from("projects").insert([{
            title,
            description,
            project_type: projectType,
            required_skills: skills,
            required_phases: phases,
            created_by: user.id
        }]);

        setLoading(false);
        if (err) { setError(err.message); return; }
        setDone(true);
    }

    if (done) {
        return (
            <div className="page-body">
                <div className="card anim-fadeup" style={{ maxWidth: 520, textAlign: "center", padding: "60px 40px" }}>
                    <div style={{ fontSize: "3rem", marginBottom: 16 }}>🚀</div>
                    <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "1.4rem", fontWeight: 800, color: "var(--text-primary)", marginBottom: 10 }}>
                        Project Created!
                    </h2>
                    <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", marginBottom: 24 }}>
                        Our AI is now scanning for the best-matching teammates based on your skill and phase requirements.
                    </p>
                    <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
                        <button className="btn btn-primary" onClick={() => setPage("match")}>
                            <Target size={15} /> View Match Results
                        </button>
                        <button className="btn btn-secondary" onClick={() => { setDone(false); setTitle(""); setDescription(""); setPhases([]); setSkills([]); }}>
                            Create Another
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="page-body">
            <div className="page-header">
                <div className="page-title"><Sparkles size={22} style={{ display: "inline", marginRight: 8, color: "var(--cyan-400)" }} />Initiate a Project</div>
                <p className="page-subtitle">Define your project and let AI find the perfect team for you</p>
            </div>

            <div style={{ maxWidth: 680 }}>
                {error && <div className="alert alert-error">{error}</div>}

                {/* Basic Details */}
                <div className="card" style={{ marginBottom: 16 }}>
                    <h3 style={{ fontWeight: 600, marginBottom: 16, fontSize: "0.95rem", color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.05em", fontSize: "0.75rem" }}>Project Details</h3>
                    <div className="form-group">
                        <label className="form-label">Project Title *</label>
                        <input placeholder="e.g. AI Smart Attendance System" value={title} onChange={e => setTitle(e.target.value)} />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Description</label>
                        <textarea placeholder="Describe your project idea, goals, and what you want to build..." value={description} onChange={e => setDescription(e.target.value)} rows={4} style={{ resize: "vertical" }} />
                    </div>
                    <div className="form-grid-2">
                        <div className="form-group">
                            <label className="form-label">Project Type</label>
                            <select value={projectType} onChange={e => setProjectType(e.target.value)}>
                                {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                            </select>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Team Size</label>
                            <select value={teamSize} onChange={e => setTeamSize(e.target.value)}>
                                {["2-3", "3-5", "5-8", "8+"].map(s => <option key={s} value={s}>{s} members</option>)}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Build Phases */}
                <div className="card" style={{ marginBottom: 16 }}>
                    <h3 style={{ fontWeight: 600, marginBottom: 4, fontSize: "0.95rem" }}>Build Phases *</h3>
                    <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginBottom: 16 }}>Select the phases your project requires — AI will match people skilled in these areas.</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                        {PHASES.map(p => (
                            <button
                                key={p}
                                onClick={() => togglePhase(p)}
                                className={phases.includes(p) ? "btn btn-primary btn-sm" : "btn btn-secondary btn-sm"}
                                style={{ transition: "all 0.15s" }}
                            >
                                {phases.includes(p) && "✓ "}{p}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Required Skills */}
                <div className="card" style={{ marginBottom: 16 }}>
                    <h3 style={{ fontWeight: 600, marginBottom: 4, fontSize: "0.95rem" }}>Required Skills</h3>
                    <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginBottom: 14 }}>What skills should your teammates have?</p>
                    <div className="skills-input-wrap">
                        {skills.map(s => (
                            <span key={s} className="skill-chip">
                                {s}
                                <button onClick={() => removeSkill(s)}><X size={11} /></button>
                            </span>
                        ))}
                        <input
                            placeholder="Type skill + Enter…"
                            value={skillInput}
                            onChange={e => setSkillInput(e.target.value)}
                            onKeyDown={e => { if ((e.key === "Enter" || e.key === ",") && skillInput.trim()) { e.preventDefault(); addSkill(skillInput); } }}
                        />
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 10 }}>
                        {SKILL_OPTIONS.filter(s => !skills.includes(s)).map(s => (
                            <button key={s} className="tag tag-blue" style={{ cursor: "pointer" }} onClick={() => addSkill(s)}>
                                <Plus size={10} /> {s}
                            </button>
                        ))}
                    </div>
                </div>

                {/* AI Banner */}
                <div style={{ padding: "14px 18px", background: "linear-gradient(135deg, rgba(37,99,235,0.12), rgba(6,182,212,0.08))", border: "1px solid rgba(59,130,246,0.2)", borderRadius: "var(--radius-sm)", marginBottom: 20, display: "flex", gap: 12, alignItems: "center" }}>
                    <Sparkles size={18} color="var(--cyan-400)" />
                    <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                        <strong style={{ color: "var(--cyan-400)" }}>AI Matching Enabled</strong> — After creating the project, our algorithm will automatically rank all registered students by skill and phase compatibility.
                    </span>
                </div>

                <button
                    className="btn btn-primary btn-lg"
                    onClick={createProject}
                    disabled={loading}
                    style={{ width: "100%", justifyContent: "center" }}
                >
                    <Sparkles size={18} />
                    {loading ? "Creating Project…" : "Create Project & Find Team"}
                </button>
            </div>
        </div>
    );
}
