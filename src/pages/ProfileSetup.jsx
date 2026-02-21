import { useState } from "react";
import { supabase } from "../supabaseClient";
import { Github, Linkedin, User, BookOpen, Code2, Plus, X, CheckCircle } from "lucide-react";

const SKILL_SUGGESTIONS = [
    "React", "Node.js", "Python", "Flutter", "Machine Learning",
    "UI/UX Design", "Arduino", "IoT", "Java", "TypeScript",
    "SQL", "Firebase", "C++", "Unity", "Figma", "Docker"
];

const BRANCHES = ["CSE", "ECE", "EEE", "Mech", "Civil", "IT", "AIDS", "AIML", "Cybersecurity", "Other"];
const YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year"];

export default function ProfileSetup({ user, onComplete }) {
    const [step, setStep] = useState(0); // 0=basic, 1=skills, 2=links
    const [name, setName] = useState(user?.user_metadata?.name || "");
    const [year, setYear] = useState("");
    const [branch, setBranch] = useState("");
    const [skills, setSkills] = useState([]);
    const [skillInput, setSkillInput] = useState("");
    const [github, setGithub] = useState("");
    const [linkedin, setLinkedin] = useState("");
    const [availability, setAvailability] = useState("Evenings");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    function addSkill(s) {
        const trimmed = s.trim();
        if (trimmed && !skills.includes(trimmed)) {
            setSkills(p => [...p, trimmed]);
        }
        setSkillInput("");
    }

    function removeSkill(s) { setSkills(p => p.filter(x => x !== s)); }

    async function saveProfile() {
        if (!name || !year ) { setError("Please fill name, year and branch."); return; }
        setLoading(true); setError("");
        const { error: err } = await supabase.from("profiles").upsert([{
            id: user.id,
            name, year,
            branch,
            skills,
            preferred_phases: [],
            availability,
            github,
            linkedin
        }]);
        setLoading(false);
        if (err) { setError(err.message); return; }
        onComplete();
    }

    const steps = ["Basic Info", "Skills", "Links & Finish"];

    return (
        <div className="profile-setup-page">
            <div className="profile-setup-card anim-fadeup">
                {/* Header */}
                <div style={{ marginBottom: 32 }}>
                    <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "1.5rem", fontWeight: 800, color: "var(--text-primary)", marginBottom: 6 }}>
                        Set Up Your Profile
                    </div>
                    <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Help teammates find you — takes 2 minutes.</p>
                </div>

                {/* Step indicator */}
                <div className="setup-step-indicator">
                    {steps.map((_, i) => (
                        <div key={i} className={`step-dot ${i <= step ? "done" : ""}`} />
                    ))}
                </div>
                <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: 28 }}>
                    Step {step + 1} of {steps.length} — <span style={{ color: "var(--blue-300)", fontWeight: 500 }}>{steps[step]}</span>
                </div>

                {error && <div className="alert alert-error">{error}</div>}

                {/* Step 0: Basic Info */}
                {step === 0 && (
                    <div className="anim-fadein">
                        <div className="form-group">
                            <label className="form-label"><User size={13} style={{ display: "inline", marginRight: 4 }} />Full Name</label>
                            <input placeholder="Your full name" value={name} onChange={e => setName(e.target.value)} />
                        </div>
                        <div className="form-grid-2">
                            <div className="form-group">
                                <label className="form-label"><BookOpen size={13} style={{ display: "inline", marginRight: 4 }} />Year</label>
                                <select value={year} onChange={e => setYear(e.target.value)}>
                                    <option value="">Select Year</option>
                                    {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                                </select>
                            </div>
                            
                            <div className="form-group">
                                <label className="form-label">Branch</label>
                                <select value={branch} onChange={e => setBranch(e.target.value)}>
                                    <option value="">Select Branch</option>
                                    {BRANCHES.map(b => <option key={b} value={b}>{b}</option>)}
                                </select>
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Availability</label>
                            <select value={availability} onChange={e => setAvailability(e.target.value)}>
                                <option>Mornings</option>
                                <option>Afternoons</option>
                                <option>Evenings</option>
                                <option>Weekends</option>
                                <option>Flexible</option>
                            </select>
                        </div>
                    </div>
                )}

                {/* Step 1: Skills */}
                {step === 1 && (
                    <div className="anim-fadein">
                        <div className="form-group">
                            <label className="form-label"><Code2 size={13} style={{ display: "inline", marginRight: 4 }} />Your Skills</label>
                            <div className="skills-input-wrap">
                                {skills.map(s => (
                                    <span key={s} className="skill-chip">
                                        {s}
                                        <button onClick={() => removeSkill(s)}><X size={11} /></button>
                                    </span>
                                ))}
                                <input
                                    placeholder="Type a skill and press Enter…"
                                    value={skillInput}
                                    onChange={e => setSkillInput(e.target.value)}
                                    onKeyDown={e => {
                                        if ((e.key === "Enter" || e.key === ",") && skillInput.trim()) {
                                            e.preventDefault();
                                            addSkill(skillInput);
                                        }
                                    }}
                                />
                            </div>
                        </div>

                        <div style={{ marginTop: 12 }}>
                            <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: 10 }}>Quick add:</div>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                                {SKILL_SUGGESTIONS.filter(s => !skills.includes(s)).map(s => (
                                    <button
                                        key={s}
                                        className="tag tag-blue"
                                        style={{ cursor: "pointer" }}
                                        onClick={() => addSkill(s)}
                                    >
                                        <Plus size={10} /> {s}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {skills.length > 0 && (
                            <div style={{ marginTop: 20, padding: "12px 14px", background: "rgba(37,99,235,0.06)", borderRadius: "var(--radius-sm)", border: "1px solid rgba(59,130,246,0.15)" }}>
                                <span style={{ fontSize: "0.8rem", color: "var(--blue-300)" }}>
                                    ✓ {skills.length} skill{skills.length > 1 ? "s" : ""} added
                                </span>
                            </div>
                        )}
                    </div>
                )}

                {/* Step 2: Links */}
                {step === 2 && (
                    <div className="anim-fadein">
                        <div className="form-group">
                            <label className="form-label"><Github size={13} style={{ display: "inline", marginRight: 4 }} />GitHub Profile URL</label>
                            <input placeholder="https://github.com/yourusername" value={github} onChange={e => setGithub(e.target.value)} />
                        </div>
                        <div className="form-group">
                            <label className="form-label"><Linkedin size={13} style={{ display: "inline", marginRight: 4 }} />LinkedIn Profile URL</label>
                            <input placeholder="https://linkedin.com/in/yourprofile" value={linkedin} onChange={e => setLinkedin(e.target.value)} />
                        </div>

                        {/* Summary */}
                        <div style={{ marginTop: 8, padding: "16px", background: "var(--bg-card2)", borderRadius: "var(--radius-sm)", border: "1px solid var(--border)" }}>
                            <div style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--text-secondary)", marginBottom: 10 }}>Profile Summary</div>
                            <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: "0.83rem", color: "var(--text-muted)" }}>
                                <span><CheckCircle size={12} style={{ color: "var(--green-400)", marginRight: 6 }} /><strong style={{ color: "var(--text-primary)" }}>{name}</strong></span>
                                <span>
                                <CheckCircle size={12} style={{ color: "var(--green-400)", marginRight: 6 }} />
                                {year}
                                </span>
                                <span><CheckCircle size={12} style={{ color: "var(--green-400)", marginRight: 6 }} />{year} · {branch}</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Navigation */}
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 32, gap: 12 }}>
                    {step > 0 ? (
                        <button className="btn btn-secondary" onClick={() => setStep(p => p - 1)}>Back</button>
                    ) : <div />}
                    {step < 2 ? (
                        <button className="btn btn-primary" onClick={() => setStep(p => p + 1)}>Continue →</button>
                    ) : (
                        <button className="btn btn-primary" onClick={saveProfile} disabled={loading}>
                            {loading ? "Saving…" : "Complete Setup 🚀"}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
