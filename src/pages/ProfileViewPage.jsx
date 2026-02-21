import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { Github, Linkedin, Edit3, Code2, LogOut, User, BookOpen } from "lucide-react";

export default function ProfileViewPage({ user, setPage, onLogout }) {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => { fetchProfile(); }, []);

    async function fetchProfile() {
        if (!user) return;
        const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single();
        setProfile(data);
        setLoading(false);
    }

    const initials = (profile?.name || user?.email || "U").slice(0, 2).toUpperCase();

    return (
        <div className="page-body">
            <div className="page-header">
                <div className="page-title"><User size={22} style={{ display: "inline", marginRight: 8, color: "var(--blue-400)" }} />My Profile</div>
                <p className="page-subtitle">Your campus identity and collaboration profile</p>
            </div>

            {loading ? (
                <div className="skeleton" style={{ height: 240, borderRadius: 12 }} />
            ) : (
                <>
                    {/* Profile Card */}
                    <div className="card card-glow" style={{ marginBottom: 16, position: "relative", overflow: "hidden" }}>
                        {/* Gradient BG strip */}
                        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 80, background: "linear-gradient(135deg, var(--blue-700), var(--blue-600))", opacity: 0.4 }} />

                        <div style={{ position: "relative", display: "flex", gap: 20, alignItems: "flex-end" }}>
                            <div style={{
                                width: 72, height: 72, borderRadius: 16,
                                background: "linear-gradient(135deg, var(--blue-500), var(--cyan-500))",
                                display: "flex", alignItems: "center", justifyContent: "center",
                                fontWeight: 800, fontSize: "1.6rem", color: "#fff",
                                border: "3px solid var(--bg-card)",
                                flexShrink: 0
                            }}>
                                {initials}
                            </div>
                            <div style={{ flex: 1, paddingBottom: 4 }}>
                                <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "1.3rem", fontWeight: 700, color: "var(--text-primary)" }}>
                                    {profile?.name || "Unnamed User"}
                                </h2>
                                <div style={{ display: "flex", gap: 10, marginTop: 4, flexWrap: "wrap" }}>
                                    {profile?.year && <span className="tag tag-blue"><BookOpen size={11} /> {profile.year}</span>}
                                    {profile?.branch && <span className="tag tag-cyan">{profile.branch}</span>}
                                    {profile?.availability && <span className="tag tag-purple">⏰ {profile.availability}</span>}
                                </div>
                            </div>
                            <div style={{ display: "flex", gap: 8 }}>
                                <button className="btn btn-secondary btn-sm" onClick={() => setPage("profile-setup")}>
                                    <Edit3 size={13} /> Edit
                                </button>
                                <button className="btn btn-danger btn-sm" onClick={onLogout}>
                                    <LogOut size={13} /> Sign Out
                                </button>
                            </div>
                        </div>

                        {profile?.bio && (
                            <p style={{ marginTop: 16, fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>
                                {profile.bio}
                            </p>
                        )}
                    </div>

                    {/* Skills */}
                    {profile?.skills?.length > 0 && (
                        <div className="card" style={{ marginBottom: 16 }}>
                            <h3 style={{ fontWeight: 600, fontSize: "0.95rem", color: "var(--text-primary)", marginBottom: 14, display: "flex", gap: 8, alignItems: "center" }}>
                                <Code2 size={16} color="var(--cyan-400)" /> Skills
                            </h3>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                                {profile.skills.map(s => <span key={s} className="tag tag-blue" style={{ fontSize: "0.82rem", padding: "4px 12px" }}>{s}</span>)}
                            </div>
                        </div>
                    )}

                    {/* Links */}
                    {(profile?.github || profile?.linkedin) && (
                        <div className="card" style={{ marginBottom: 16 }}>
                            <h3 style={{ fontWeight: 600, fontSize: "0.95rem", color: "var(--text-primary)", marginBottom: 14 }}>Links</h3>
                            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                                {profile?.github && (
                                    <a href={profile.github} target="_blank" rel="noreferrer" style={{ display: "flex", gap: 12, alignItems: "center", color: "var(--text-secondary)", textDecoration: "none" }}>
                                        <div style={{ width: 36, height: 36, background: "rgba(255,255,255,0.05)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                            <Github size={16} />
                                        </div>
                                        <span style={{ fontSize: "0.875rem" }}>{profile.github}</span>
                                    </a>
                                )}
                                {profile?.linkedin && (
                                    <a href={profile.linkedin} target="_blank" rel="noreferrer" style={{ display: "flex", gap: 12, alignItems: "center", color: "var(--text-secondary)", textDecoration: "none" }}>
                                        <div style={{ width: 36, height: 36, background: "rgba(14,118,168,0.15)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                            <Linkedin size={16} color="#0e76a8" />
                                        </div>
                                        <span style={{ fontSize: "0.875rem" }}>{profile.linkedin}</span>
                                    </a>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Email */}
                    <div className="card">
                        <h3 style={{ fontWeight: 600, fontSize: "0.95rem", color: "var(--text-primary)", marginBottom: 10 }}>Account</h3>
                        <div style={{ fontSize: "0.875rem", color: "var(--text-muted)" }}>Email: <span style={{ color: "var(--text-secondary)" }}>{user?.email}</span></div>
                    </div>
                </>
            )}
        </div>
    );
}
