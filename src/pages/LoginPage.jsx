import { useState } from "react";
import { supabase } from "../supabaseClient";
import { Eye, EyeOff, Sparkles, Users, Target, Zap } from "lucide-react";

export default function LoginPage({ onAuth }) {
    const [mode, setMode] = useState("signin"); // signin | signup
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    async function handleSignUp() {
        if (!name || !email || !password) {
            setError("Please fill in all fields.");
            return;
        }
        setLoading(true); setError(""); setSuccess("");
        const { data, error: err } = await supabase.auth.signUp({ email, password });
        if (err) { setError(err.message); setLoading(false); return; }

        await supabase.from("profiles").insert([{
            id: data.user.id,
            name,
            skills: [],
            preferred_phases: [],
            availability: "Evenings"
        }]);

        setSuccess("Account created! Please check your email to verify.");
        setLoading(false);
    }

    async function handleSignIn() {
        if (!email || !password) { setError("Please enter email and password."); return; }
        setLoading(true); setError("");
        const { data, error: err } = await supabase.auth.signInWithPassword({ email, password });
        if (err) { setError(err.message); setLoading(false); return; }
        onAuth(data.user);
    }

    const features = [
        { icon: Target, label: "AI-Powered Matching", desc: "Get matched with teammates based on skills & availability" },
        { icon: Users, label: "Team Collaboration", desc: "Chat, assign tasks, schedule meets — all in one place" },
        { icon: Zap, label: "Campus Pulse", desc: "Real-time insights on skill trends and project activity" },
    ];

    return (
        <div className="auth-page">
            {/* Left Panel */}
            <div className="auth-left">
                <div style={{ position: "relative", zIndex: 1 }}>
                    {/* Logo */}
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 40 }}>
                        <div style={{
                            width: 44, height: 44,
                            background: "linear-gradient(135deg, var(--blue-500), var(--cyan-500))",
                            borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center"
                        }}>
                            <Sparkles size={22} color="#fff" />
                        </div>
                        <span style={{
                            fontFamily: "'Space Grotesk', sans-serif",
                            fontSize: "1.6rem", fontWeight: 800,
                            background: "linear-gradient(135deg, #fff, var(--blue-200))",
                            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
                        }}>TeamSync</span>
                    </div>

                    {/* Headline */}
                    <h1 style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: "clamp(2rem, 4vw, 3rem)",
                        fontWeight: 800,
                        lineHeight: 1.15,
                        marginBottom: 16,
                        color: "#fff"
                    }}>
                        Find Your Team.<br />
                        <span style={{
                            background: "linear-gradient(135deg, var(--blue-300), var(--cyan-400))",
                            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
                        }}>Build Something Real.</span>
                    </h1>

                    <p style={{ color: "var(--text-secondary)", fontSize: "1rem", lineHeight: 1.7, marginBottom: 48, maxWidth: 420 }}>
                        Connect with talented peers, form project teams, and collaborate seamlessly — all within your campus ecosystem.
                    </p>

                    {/* Feature List */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                        {features.map(({ icon: Icon, label, desc }) => (
                            <div key={label} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                                <div style={{
                                    width: 38, height: 38, borderRadius: 10,
                                    background: "rgba(37,99,235,0.2)",
                                    border: "1px solid rgba(59,130,246,0.3)",
                                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0
                                }}>
                                    <Icon size={18} color="var(--blue-300)" />
                                </div>
                                <div>
                                    <div style={{ fontWeight: 600, fontSize: "0.9rem", color: "#e2eaf8", marginBottom: 2 }}>{label}</div>
                                    <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", lineHeight: 1.5 }}>{desc}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Stats */}
                    <div style={{ display: "flex", gap: 36, marginTop: 48, paddingTop: 36, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                        {[["120+", "Projects"], ["850+", "Students"], ["98%", "Match Rate"]].map(([val, lbl]) => (
                            <div key={lbl}>
                                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--blue-300)" }}>{val}</div>
                                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 2 }}>{lbl}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Panel – Form */}
            <div className="auth-right">
                <div className="auth-form-wrap anim-fadein">
                    <div className="auth-logo">TeamSync</div>
                    <p className="auth-tagline">
                        {mode === "signup" ? "Create your campus account" : "Welcome back! Sign in to continue"}
                    </p>

                    {/* Toggle */}
                    <div className="auth-toggle">
                        <button className={mode === "signin" ? "active" : ""} onClick={() => { setMode("signin"); setError(""); setSuccess(""); }}>
                            Sign In
                        </button>
                        <button className={mode === "signup" ? "active" : ""} onClick={() => { setMode("signup"); setError(""); setSuccess(""); }}>
                            Sign Up
                        </button>
                    </div>

                    {/* Alerts */}
                    {error && <div className="alert alert-error">{error}</div>}
                    {success && <div className="alert alert-success">{success}</div>}

                    {/* Fields */}
                    {mode === "signup" && (
                        <div className="form-group">
                            <label className="form-label">Full Name</label>
                            <input placeholder="e.g. Rames Kumar" value={name} onChange={e => setName(e.target.value)} />
                        </div>
                    )}

                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input type="email" placeholder="you@college.edu" value={email} onChange={e => setEmail(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <div style={{ position: "relative" }}>
                            <input
                                type={showPass ? "text" : "password"}
                                placeholder="••••••••"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                style={{ paddingRight: 44 }}
                                onKeyDown={e => e.key === "Enter" && (mode === "signup" ? handleSignUp() : handleSignIn())}
                            />
                            <button
                                onClick={() => setShowPass(p => !p)}
                                style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)", background: "none", border: "none" }}
                            >
                                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                    </div>

                    <button
                        className={`btn btn-primary btn-lg`}
                        style={{ width: "100%", justifyContent: "center", marginTop: 8 }}
                        onClick={mode === "signup" ? handleSignUp : handleSignIn}
                        disabled={loading}
                    >
                        {loading ? "Please wait…" : mode === "signup" ? "Create Account" : "Sign In"}
                    </button>

                    <p style={{ textAlign: "center", marginTop: 20, fontSize: "0.82rem", color: "var(--text-muted)" }}>
                        {mode === "signin" ? "Don't have an account? " : "Already have an account? "}
                        <button
                            style={{ color: "var(--blue-300)", fontWeight: 600, background: "none", border: "none" }}
                            onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setError(""); setSuccess(""); }}
                        >
                            {mode === "signin" ? "Sign Up" : "Sign In"}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
}
