import { useEffect, useState, useRef } from "react";
import { supabase } from "../supabaseClient";
import {
    MessageSquare, CheckSquare, Video, Link2,
    Send, Plus, Check, Trash2, ExternalLink, Video as VideoIcon
} from "lucide-react";

export default function TeamRoomPage({ subPage, user }) {

    // ── Chat ──────────────────────────────────────────────
    const [messages, setMessages] = useState([]);
    const [chatText, setChatText] = useState("");
    const chatEndRef = useRef(null);

    useEffect(() => { if (subPage === "team-chat") fetchMessages(); }, [subPage]);
    useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

    async function fetchMessages() {
        const { data } = await supabase.from("team_messages").select("*").limit(50).order("created_at", { ascending: true });
        setMessages(data || []);
    }

    async function sendMessage() {
        if (!chatText.trim()) return;
        const { data: ud } = await supabase.auth.getUser();
        if (!ud?.user) return;
        await supabase.from("team_messages").insert([{ team_id: "TEMP", sender_id: ud.user.id, message: chatText }]);
        setChatText("");
        fetchMessages();
    }

    // ── Tasks ─────────────────────────────────────────────
    const [tasks, setTasks] = useState([]);
    const [taskTitle, setTaskTitle] = useState("");
    const [checkedTasks, setCheckedTasks] = useState({});

    useEffect(() => { if (subPage === "team-tasks") fetchTasks(); }, [subPage]);

    async function fetchTasks() {
        const { data } = await supabase.from("team_tasks").select("*").order("created_at", { ascending: false });
        setTasks(data || []);
    }

    async function addTask() {
        if (!taskTitle.trim()) return;
        await supabase.from("team_tasks").insert([{ team_id: "TEMP", title: taskTitle }]);
        setTaskTitle(""); fetchTasks();
    }

    // ── Meetups ───────────────────────────────────────────
    const [meetTitle, setMeetTitle] = useState("");
    const [meetMode, setMeetMode] = useState("Online");
    const [meetDate, setMeetDate] = useState("");

    async function addMeet() {
        if (!meetTitle.trim()) return;
        await supabase.from("team_meetups").insert([{ team_id: "TEMP", title: meetTitle, mode: meetMode, scheduled_at: meetDate || null }]);
        setMeetTitle(""); setMeetDate("");
        alert("Meetup scheduled! ✅");
    }

    // ── Pins ──────────────────────────────────────────────
    const [pins, setPins] = useState([]);
    const [pinTitle, setPinTitle] = useState("");
    const [pinLink, setPinLink] = useState("");

    useEffect(() => { if (subPage === "team-pins") fetchPins(); }, [subPage]);

    async function fetchPins() {
        const { data } = await supabase.from("pinned_items").select("*").limit(20);
        setPins(data || []);
    }

    async function addPin() {
        if (!pinTitle.trim() || !pinLink.trim()) return;
        await supabase.from("pinned_items").insert([{ team_id: "TEMP", title: pinTitle, link: pinLink }]);
        setPinTitle(""); setPinLink(""); fetchPins();
    }

    const myId = user?.id;

    return (
        <div className="page-body">
            {/* ── CHAT ── */}
            {subPage === "team-chat" && (
                <>
                    <div className="page-header">
                        <div className="page-title"><MessageSquare size={22} style={{ display: "inline", marginRight: 8, color: "var(--blue-400)" }} />Team Chat</div>
                        <p className="page-subtitle">Real-time team messaging</p>
                    </div>
                    <div className="chat-window">
                        <div className="chat-messages">
                            {messages.length === 0 && (
                                <div className="empty-state" style={{ flex: 1 }}>
                                    <MessageSquare size={32} />
                                    <p>No messages yet. Start the conversation!</p>
                                </div>
                            )}
                            {messages.map(m => {
                                const isMine = m.sender_id === myId;
                                const initials = m.sender_id?.slice(0, 2).toUpperCase() || "?";
                                return (
                                    <div key={m.id} className={`chat-msg ${isMine ? "mine" : ""}`}>
                                        <div className="chat-msg-avatar">{initials}</div>
                                        <div>
                                            {!isMine && <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginBottom: 3, marginLeft: 2 }}>{m.sender_id?.slice(0, 8)}</div>}
                                            <div className="chat-bubble">{m.message}</div>
                                            {m.created_at && <div style={{ fontSize: "0.68rem", color: "var(--text-muted)", marginTop: 2, textAlign: isMine ? "right" : "left" }}>
                                                {new Date(m.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                                            </div>}
                                        </div>
                                    </div>
                                );
                            })}
                            <div ref={chatEndRef} />
                        </div>
                        <div className="chat-input-bar">
                            <input
                                placeholder="Type a message…"
                                value={chatText}
                                onChange={e => setChatText(e.target.value)}
                                onKeyDown={e => e.key === "Enter" && sendMessage()}
                            />
                            <button className="btn btn-primary btn-sm" onClick={sendMessage}>
                                <Send size={14} />
                            </button>
                        </div>
                    </div>
                </>
            )}

            {/* ── TASKS ── */}
            {subPage === "team-tasks" && (
                <>
                    <div className="page-header">
                        <div className="page-title"><CheckSquare size={22} style={{ display: "inline", marginRight: 8, color: "var(--green-400)" }} />Team Tasks</div>
                        <p className="page-subtitle">Assign and track your team's to-dos</p>
                    </div>
                    <div className="card" style={{ marginBottom: 16 }}>
                        <div style={{ display: "flex", gap: 10 }}>
                            <input placeholder="Add a new task…" value={taskTitle} onChange={e => setTaskTitle(e.target.value)} onKeyDown={e => e.key === "Enter" && addTask()} />
                            <button className="btn btn-primary" style={{ flexShrink: 0 }} onClick={addTask}>
                                <Plus size={15} /> Add
                            </button>
                        </div>
                    </div>
                    {tasks.length === 0 ? (
                        <div className="empty-state"><CheckSquare size={36} /><p>No tasks yet. Add one above!</p></div>
                    ) : (
                        tasks.map(t => (
                            <div key={t.id} className="task-item">
                                <div
                                    className={`task-checkbox ${checkedTasks[t.id] ? "checked" : ""}`}
                                    onClick={() => setCheckedTasks(p => ({ ...p, [t.id]: !p[t.id] }))}
                                >
                                    {checkedTasks[t.id] && <Check size={11} color="#fff" />}
                                </div>
                                <span style={{
                                    flex: 1, fontSize: "0.875rem", color: "var(--text-primary)",
                                    textDecoration: checkedTasks[t.id] ? "line-through" : "none",
                                    color: checkedTasks[t.id] ? "var(--text-muted)" : "var(--text-primary)"
                                }}>
                                    {t.title}
                                </span>
                                <span className="tag tag-blue" style={{ fontSize: "0.7rem" }}>Pending</span>
                            </div>
                        ))
                    )}
                </>
            )}

            {/* ── MEETUPS ── */}
            {subPage === "team-meetups" && (
                <>
                    <div className="page-header">
                        <div className="page-title"><Video size={22} style={{ display: "inline", marginRight: 8, color: "var(--purple-400)" }} />Meetups</div>
                        <p className="page-subtitle">Schedule team sync meetings</p>
                    </div>
                    <div className="card" style={{ marginBottom: 20 }}>
                        <h3 style={{ fontWeight: 600, marginBottom: 16, fontSize: "0.95rem" }}>Schedule a Meeting</h3>
                        <div className="form-group">
                            <label className="form-label">Meeting Title</label>
                            <input placeholder="e.g. Sprint Review" value={meetTitle} onChange={e => setMeetTitle(e.target.value)} />
                        </div>
                        <div className="form-grid-2">
                            <div className="form-group">
                                <label className="form-label">Mode</label>
                                <select value={meetMode} onChange={e => setMeetMode(e.target.value)}>
                                    <option>Online</option>
                                    <option>Offline</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Date & Time</label>
                                <input type="datetime-local" value={meetDate} onChange={e => setMeetDate(e.target.value)} />
                            </div>
                        </div>
                        <button className="btn btn-primary" onClick={addMeet}><VideoIcon size={14} /> Schedule Meet</button>
                    </div>

                    {/* Default meet cards */}
                    {[
                        { title: "Weekly Sync", mode: "Online", time: "Mon 8:00 PM", link: "meet.google.com/abc-def" },
                        { title: "Code Review", mode: "Offline", time: "Wed 3:00 PM", link: "Room 204, CSE Block" },
                    ].map((m, i) => (
                        <div key={i} className="meetup-card">
                            <div style={{
                                width: 40, height: 40, borderRadius: 10,
                                background: m.mode === "Online" ? "rgba(37,99,235,0.15)" : "rgba(139,92,246,0.15)",
                                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0
                            }}>
                                <VideoIcon size={18} color={m.mode === "Online" ? "var(--blue-400)" : "var(--purple-400)"} />
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: 600, fontSize: "0.875rem", color: "var(--text-primary)" }}>{m.title}</div>
                                <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: 2 }}>{m.link}</div>
                            </div>
                            <span className={m.mode === "Online" ? "tag tag-blue" : "tag tag-purple"}>{m.mode}</span>
                            <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{m.time}</span>
                        </div>
                    ))}
                </>
            )}

            {/* ── PINS ── */}
            {subPage === "team-pins" && (
                <>
                    <div className="page-header">
                        <div className="page-title"><Link2 size={22} style={{ display: "inline", marginRight: 8, color: "var(--yellow-400)" }} />Pinned Links</div>
                        <p className="page-subtitle">Important team resources in one place</p>
                    </div>
                    <div className="card" style={{ marginBottom: 20 }}>
                        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                            <input placeholder="Link title" value={pinTitle} onChange={e => setPinTitle(e.target.value)} style={{ flex: 1, minWidth: 120 }} />
                            <input placeholder="https://…" value={pinLink} onChange={e => setPinLink(e.target.value)} style={{ flex: 2, minWidth: 180 }} />
                            <button className="btn btn-primary" style={{ flexShrink: 0 }} onClick={addPin}><Plus size={14} /> Pin</button>
                        </div>
                    </div>
                    {(pins.length === 0 ? [
                        { title: "Project Figma Design", link: "https://figma.com/team-design" },
                        { title: "GitHub Repository", link: "https://github.com/team/project" },
                        { title: "Meeting Notes Doc", link: "https://docs.google.com/notes" },
                    ] : pins).map((p, i) => (
                        <div key={p.id || i} className="pin-card">
                            <div style={{ width: 36, height: 36, borderRadius: 8, background: "rgba(250,204,21,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                <Link2 size={16} color="var(--yellow-400)" />
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ fontWeight: 600, fontSize: "0.875rem", color: "var(--text-primary)", marginBottom: 2 }}>{p.title}</div>
                                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.link}</div>
                            </div>
                            <a href={p.link} target="_blank" rel="noreferrer" className="btn btn-ghost btn-icon" title="Open link">
                                <ExternalLink size={14} />
                            </a>
                        </div>
                    ))}
                </>
            )}
        </div>
    );
}
