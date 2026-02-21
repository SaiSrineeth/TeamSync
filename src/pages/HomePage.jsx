import { Sparkles, ArrowRight, Compass, Users, Target, Zap, FolderKanban } from "lucide-react";

export default function HomePage({ setPage, user }) {
    const name = user?.user_metadata?.name || user?.email?.split("@")[0] || "there";

    const featureCards = [
        {
            icon: FolderKanban, title: "Projects",
            desc: "Browse ongoing and past projects, or explore new ones to join.",
            action: () => setPage("projects-explore"),
            color: "var(--blue-500)", bg: "rgba(37,99,235,0.12)"
        },
        {
            icon: Zap, title: "Campus Pulse",
            desc: "Live feed of skill trends, active teams, and upcoming events.",
            action: () => setPage("campus-skills"),
            color: "var(--cyan-400)", bg: "rgba(6,182,212,0.1)"
        },
        {
            icon: Users, title: "Team Room",
            desc: "Your team workspace — chat, tasks, meetups and pinned resources.",
            action: () => setPage("team-chat"),
            color: "var(--purple-400)", bg: "rgba(139,92,246,0.12)"
        },
        {
            icon: Target, title: "Match Results",
            desc: "AI-curated teammate recommendations based on your project needs.",
            action: () => setPage("match"),
            color: "var(--green-400)", bg: "rgba(74,222,128,0.1)"
        },
    ];

    return (
        <div style={{ position: "relative", overflow: "hidden" }}>
            {/* Glow */}
            <div className="hero-bg-glow" />

            {/* Hero */}
            <section className="hero-section">
                <div className="hero-content">
                    <div className="hero-badge">
                        <Sparkles size={12} />
                        AI-Powered Campus Collaboration
                    </div>

                    <h1 className="hero-title">
                        Find Your Team.<br />
                        <span className="highlight">Build Something Real.</span>
                    </h1>

                    <p className="hero-desc">
                        TeamSync connects students with the right collaborators — using intelligent skill matching, real-time team workspaces, and campus-wide project discovery.
                    </p>

                    <div className="hero-actions">
                        <button className="btn btn-primary btn-lg" onClick={() => setPage("initiate")}>
                            <Sparkles size={18} /> Get Started
                        </button>
                        <button className="btn btn-secondary btn-lg" onClick={() => setPage("projects-explore")}>
                            <Compass size={18} /> Explore Projects <ArrowRight size={16} />
                        </button>
                    </div>

                    <div className="hero-stats">
                        {[
                            { num: "120+", label: "Active Projects" },
                            { num: "850+", label: "Students Registered" },
                            { num: "98%", label: "Match Accuracy" },
                            { num: "40+", label: "Teams Formed" },
                        ].map(({ num, label }) => (
                            <div key={label}>
                                <div className="hero-stat-num">{num}</div>
                                <div className="hero-stat-label">{label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Feature Cards */}
            <section style={{ padding: "0 36px 60px" }}>
                <h2 style={{
                    fontFamily: "'Space Grotesk',sans-serif", fontSize: "1.4rem", fontWeight: 700,
                    color: "var(--text-primary)", marginBottom: 20
                }}>
                    Explore the Platform
                </h2>
                <div className="card-grid">
                    {featureCards.map(({ icon: Icon, title, desc, action, color, bg }) => (
                        <div
                            key={title}
                            className="card"
                            style={{ cursor: "pointer", transition: "all 0.2s" }}
                            onClick={action}
                            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.borderColor = color; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.borderColor = ""; }}
                        >
                            <div style={{ width: 44, height: 44, borderRadius: 12, background: bg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                                <Icon size={20} color={color} />
                            </div>
                            <h3 style={{ fontWeight: 700, fontSize: "1rem", color: "var(--text-primary)", marginBottom: 6 }}>{title}</h3>
                            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: 1.6 }}>{desc}</p>
                            <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 4, fontSize: "0.82rem", color: color, fontWeight: 500 }}>
                                Explore <ArrowRight size={13} />
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
