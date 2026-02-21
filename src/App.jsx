import { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";
import "./index.css";

// Auth & Setup
import LoginPage from "./pages/LoginPage";
import ProfileSetup from "./pages/ProfileSetup";

// Layout
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";

// Pages
import HomePage from "./pages/HomePage";
import ProjectsPage from "./pages/ProjectsPage";
import CampusPulsePage from "./pages/CampusPulsePage";
import TeamRoomPage from "./pages/TeamRoomPage";
import MatchResultsPage from "./pages/MatchResultsPage";
import InitiateProjectPage from "./pages/InitiateProjectPage";
import NotificationsPage from "./pages/NotificationsPage";
import ProfileViewPage from "./pages/ProfileViewPage";

export default function App() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [page, setPage] = useState("home");

  // ─── Auth state ───────────────────────────────────
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) loadProfile(session.user.id);
      else setAuthLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_ev, session) => {
      setUser(session?.user ?? null);
      if (session?.user) loadProfile(session.user.id);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  async function loadProfile(userId) {
    const { data } = await supabase.from("profiles").select("*").eq("id", userId).single();
    setProfile(data);
    setAuthLoading(false);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setUser(null); setProfile(null); setPage("home");
  }

  // ─── Loading spinner ──────────────────────────────
  if (authLoading) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg-base)", flexDirection: "column", gap: 16 }}>
        <div style={{
          width: 48, height: 48,
          border: "3px solid var(--border)",
          borderTopColor: "var(--blue-400)",
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite"
        }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); }}`}</style>
        <span style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Loading TeamSync…</span>
      </div>
    );
  }

  // ─── Not logged in ────────────────────────────────
  if (!user) {
    return <LoginPage onAuth={(u) => { setUser(u); loadProfile(u.id); }} />;
  }

  // ─── Profile not set up ────────────────────────────
  const profileMissing = !profile || !profile.name || !profile.year;
  if (profileMissing && page !== "profile-view") {
    return <ProfileSetup user={user} onComplete={() => { loadProfile(user.id); setPage("home"); }} />;
  }

  // ─── Page renderer ────────────────────────────────
  function renderPage() {
    if (page === "home") return <HomePage setPage={setPage} user={user} />;
    if (page.startsWith("projects-")) return <ProjectsPage subPage={page} setPage={setPage} user={user} />;
    if (page.startsWith("campus-")) return <CampusPulsePage subPage={page} />;
    if (page.startsWith("team-")) return <TeamRoomPage subPage={page} user={user} />;
    if (page === "match") return <MatchResultsPage />;
    if (page === "initiate") return <InitiateProjectPage setPage={setPage} />;
    if (page === "notifications") return <NotificationsPage setPage={setPage} />;
    if (page === "profile-view") return <ProfileViewPage user={user} setPage={setPage} onLogout={handleLogout} />;
    if (page === "profile-setup") return <ProfileSetup user={user} onComplete={() => { loadProfile(user.id); setPage("profile-view"); }} />;
    return <HomePage setPage={setPage} user={user} />;
  }

  // ─── Main app shell ───────────────────────────────
  return (
    <div className="app-layout">
      <Sidebar activePage={page} setPage={setPage} user={user} />
      <div className="main-content">
        <TopBar activePage={page} setPage={setPage} />
        {renderPage()}
      </div>
    </div>
  );
}