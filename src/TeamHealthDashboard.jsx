import { useCallback, useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { PILLARS, QUESTIONS } from "./teamHealthData.js";
import { GUIDE } from "./TeamHealthGuide.jsx";
import { thApi, getSessionToken, saveSession } from "./licenseAccess.js";

const COLORS = {
  cream: "#F7F2E9", white: "#FFFFFF", blush: "#F3E7E2", crimson: "#A4283A", ink: "#2A2521",
  slate: "#7A7268", slateLight: "#A8A096", border: "rgba(42,37,33,0.10)",
};

const bandIndex = (score) => (score >= 22 ? 0 : score >= 18 ? 1 : score >= 14 ? 2 : score >= 10 ? 3 : 4);

function SparkMark({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <path d="M14 1 L24 14 L14 27 L4 14 Z" fill="none" stroke={COLORS.crimson} strokeWidth="1.5" />
      <path d="M14 7 L19 14 L14 21 L9 14 Z" fill={COLORS.crimson} />
    </svg>
  );
}

function Bar({ label, value, color, strong }) {
  return (
    <div style={{ marginBottom: "10px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "4px", color: COLORS.slate }}>
        <span style={{ fontWeight: strong ? "700" : "500", color: strong ? COLORS.ink : COLORS.slate }}>{label}</span>
        <span style={{ fontWeight: "700", color: COLORS.ink }}>{value} / 25</span>
      </div>
      <div style={{ height: "10px", background: "rgba(42,37,33,0.08)", borderRadius: "5px", overflow: "hidden" }}>
        <div style={{ width: `${(value / 25) * 100}%`, height: "100%", background: color, borderRadius: "5px" }} />
      </div>
    </div>
  );
}

function gapNote(leader, team) {
  const d = leader - team;
  if (d >= 4) return { tone: "warn", text: "You rate this higher than your team does. That gap is a possible blind spot. Ask your team what they're seeing that you may not be." };
  if (d <= -4) return { tone: "good", text: "Your team rates this higher than you do. They may see strengths you're discounting. Ask what they value here." };
  return { tone: "ok", text: "You and your team see this area similarly. That shared picture is a strong place to start." };
}

export default function TeamHealthDashboard() {
  const { id } = useParams();
  const [qs] = useSearchParams();
  const token = qs.get("t") || getSessionToken(id);

  const [data, setData] = useState(null);
  const [state, setState] = useState("loading"); // loading | ready | forbidden | notfound | error
  const [mine, setMine] = useState(Array(QUESTIONS.length).fill(0));
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);

  const load = useCallback(async () => {
    const r = await thApi("results", { id, token });
    if (r.ok) {
      setData(r.data);
      if (token && qs.get("t")) saveSession({ id, token, teamName: r.data.team_name });
      if (r.data.leader) setMine(r.data.leader.answers);
      else setEditing(true);
      setState("ready");
    } else if (r.status === 403) setState("forbidden");
    else if (r.status === 404) setState("notfound");
    else setState("error");
  }, [id, token, qs]);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@300;400;500;600;700&display=swap";
    document.head.appendChild(link);
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const teamLink = `${window.location.origin}/team-health/survey/${id}`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(teamLink); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch (e) { /* ignore */ }
  };

  const saveMine = async () => {
    setSaving(true);
    const r = await thApi("leader", { id, token, answers: mine });
    setSaving(false);
    if (r.ok) { setEditing(false); load(); }
  };

  const shell = (children) => (
    <div style={{ background: COLORS.cream, minHeight: "100vh", fontFamily: "'Inter', sans-serif", color: COLORS.ink }}>
      <style>{`@media print { .no-print { display: none !important; } }`}</style>
      <div className="no-print" style={{ padding: "18px 24px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
        <a href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none", color: COLORS.ink }}>
          <SparkMark />
          <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "14px", fontWeight: "700", letterSpacing: "0.5px" }}>
            CATALYST <span style={{ color: COLORS.slate, fontWeight: "400" }}>LEADERSHIP CO.</span>
          </span>
        </a>
        <a href="/team-health/access" style={{ fontSize: "13px", color: COLORS.slate, textDecoration: "none" }}>← Your Diagnostic</a>
      </div>
      <div style={{ maxWidth: "820px", margin: "0 auto", padding: "40px 20px 80px" }}>{children}</div>
    </div>
  );

  if (state === "loading") return shell(<p style={{ color: COLORS.slate }}>Loading your session…</p>);
  if (state === "notfound") return shell(<p style={{ color: COLORS.slate }}>We couldn't find that session.</p>);
  if (state === "forbidden") {
    return shell(
      <p style={{ color: COLORS.slate, lineHeight: 1.75 }}>
        This results page is private to the leader who created it. Open it from the browser you used to start the session, or use your original dashboard link. <a href="/team-health/access" style={{ color: COLORS.crimson }}>Go to your diagnostic</a>.
      </p>
    );
  }
  if (state === "error") return shell(<p style={{ color: COLORS.slate }}>Something went wrong loading results. Please refresh in a moment.</p>);

  const hasLeader = !!data.leader;
  const unlocked = !!data.team;

  return shell(
    <>
      <p style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "3px", color: COLORS.crimson, textTransform: "uppercase", margin: "0 0 10px" }}>Team Health Diagnostic · Digital Session</p>
      <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(28px, 5vw, 40px)", fontWeight: "700", letterSpacing: "-1px", lineHeight: 1.1, margin: "0 0 28px" }}>{data.team_name}</h1>

      {/* Step 1: team link */}
      <div className="no-print" style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: "8px", padding: "24px", marginBottom: "16px" }}>
        <p style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "2px", color: COLORS.crimson, textTransform: "uppercase", margin: "0 0 10px" }}>1 · Share the team link</p>
        <p style={{ fontSize: "14px", color: COLORS.slate, lineHeight: 1.7, fontWeight: "300", margin: "0 0 14px" }}>
          Send this to your team. They answer anonymously on their phone or computer and never see results. Bookmark this page so you can come back and check progress.
        </p>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <input readOnly value={teamLink} onFocus={(e) => e.target.select()} style={{ flex: "1 1 260px", padding: "12px 14px", fontSize: "13px", border: `1px solid ${COLORS.border}`, borderRadius: "4px", background: COLORS.cream, color: COLORS.ink, fontFamily: "'Inter', sans-serif" }} />
          <button onClick={copy} style={{ padding: "12px 22px", background: COLORS.ink, color: COLORS.white, border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: "700", fontSize: "12px", letterSpacing: "1.5px", textTransform: "uppercase", fontFamily: "'Inter', sans-serif" }}>
            {copied ? "Copied" : "Copy Link"}
          </button>
        </div>
        <p style={{ fontSize: "13px", color: COLORS.slate, margin: "14px 0 0" }}>
          <strong style={{ color: COLORS.ink }}>{data.count}</strong> {data.count === 1 ? "response" : "responses"} so far.{" "}
          <button onClick={load} style={{ background: "none", border: "none", color: COLORS.crimson, cursor: "pointer", textDecoration: "underline", fontSize: "13px", padding: 0, fontFamily: "'Inter', sans-serif" }}>Refresh</button>
        </p>
      </div>

      {/* Step 2: leader's own read */}
      <div className="no-print" style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: "8px", padding: "24px", marginBottom: "32px" }}>
        <p style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "2px", color: COLORS.crimson, textTransform: "uppercase", margin: "0 0 10px" }}>2 · Your own read as the leader</p>
        {!editing ? (
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
            <p style={{ fontSize: "14px", color: COLORS.slate, margin: 0 }}>Your answers are saved. They're compared against your team's below.</p>
            <button onClick={() => setEditing(true)} style={{ background: "none", border: `1px solid ${COLORS.border}`, borderRadius: "4px", padding: "10px 18px", cursor: "pointer", fontSize: "12px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", fontFamily: "'Inter', sans-serif" }}>Edit</button>
          </div>
        ) : (
          <>
            <p style={{ fontSize: "14px", color: COLORS.slate, lineHeight: 1.7, fontWeight: "300", margin: "0 0 18px" }}>
              Answer the same 15 statements about your team, honestly. Do this before looking at the results so your read stays uninfluenced.
            </p>
            {QUESTIONS.map((q, i) => (
              <div key={i} style={{ padding: "16px 0", borderTop: `1px solid ${COLORS.border}` }}>
                <p style={{ fontSize: "14px", lineHeight: 1.6, margin: "0 0 10px" }}><span style={{ color: COLORS.slateLight, fontWeight: "600", marginRight: "6px" }}>{i + 1}.</span>{q}</p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "6px", maxWidth: "360px" }}>
                  {[1, 2, 3, 4, 5].map((n) => {
                    const on = mine[i] === n;
                    return (
                      <button key={n} onClick={() => setMine((a) => a.map((v, j) => (j === i ? n : v)))}
                        style={{ padding: "10px 0", borderRadius: "6px", cursor: "pointer", fontFamily: "'Space Grotesk', sans-serif", fontWeight: "700", fontSize: "15px",
                          border: `1.5px solid ${on ? COLORS.crimson : COLORS.border}`, background: on ? COLORS.crimson : COLORS.white, color: on ? COLORS.white : COLORS.ink }}>{n}</button>
                    );
                  })}
                </div>
              </div>
            ))}
            <button onClick={saveMine} disabled={mine.some((n) => !n) || saving}
              style={{ marginTop: "18px", padding: "14px 28px", background: COLORS.crimson, color: COLORS.white, border: "none", borderRadius: "4px", fontWeight: "700", fontSize: "12px", letterSpacing: "1.5px", textTransform: "uppercase", cursor: mine.some((n) => !n) || saving ? "not-allowed" : "pointer", opacity: mine.some((n) => !n) || saving ? 0.5 : 1, fontFamily: "'Inter', sans-serif" }}>
              {saving ? "Saving…" : "Save My Answers"}
            </button>
          </>
        )}
      </div>

      {/* Results */}
      <p style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "2px", color: COLORS.crimson, textTransform: "uppercase", margin: "0 0 14px" }}>3 · Results</p>

      {!unlocked && (
        <div style={{ background: COLORS.blush, borderRadius: "8px", padding: "24px", color: COLORS.slate, fontSize: "14px", lineHeight: 1.75 }}>
          Results appear once at least <strong style={{ color: COLORS.ink }}>{data.min}</strong> team members have responded, which protects everyone's anonymity. You have {data.count} so far.
        </div>
      )}

      {unlocked && !hasLeader && (
        <div style={{ background: COLORS.blush, borderRadius: "8px", padding: "24px", color: COLORS.slate, fontSize: "14px", lineHeight: 1.75 }}>
          Your team's results are ready. Save your own answers in step 2 to see how your read compares.
        </div>
      )}

      {unlocked && PILLARS.map((p, pi) => {
        const team = data.team.pillars[pi];
        const lead = hasLeader ? data.leader.pillars[pi] : null;
        const band = GUIDE[p.name][bandIndex(team)];
        const note = hasLeader ? gapNote(lead, team) : null;
        return (
          <div key={p.name} style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: "8px", padding: "28px", marginBottom: "18px", pageBreakInside: "avoid" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "18px" }}>
              <div style={{ width: "5px", height: "24px", background: p.color, borderRadius: "2px" }} />
              <div>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "20px", fontWeight: "700", margin: 0 }}>{p.name}</h3>
                <p style={{ fontSize: "12px", color: COLORS.slateLight, margin: 0 }}>{p.sub}</p>
              </div>
            </div>
            <Bar label="Team average" value={team} color={p.color} strong />
            {lead !== null && <Bar label="Your read" value={lead} color={COLORS.slateLight} />}
            <div style={{ display: "inline-block", marginTop: "6px", fontSize: "12px", fontWeight: "700", color: band.color, background: band.bg, border: `1px solid ${band.color}30`, padding: "3px 12px", borderRadius: "10px" }}>
              Team: {band.label} ({band.range})
            </div>
            {note && <p style={{ fontSize: "14px", lineHeight: 1.7, color: COLORS.ink, margin: "16px 0 0", padding: "12px 14px", background: COLORS.cream, borderRadius: "6px", borderLeft: `3px solid ${note.tone === "warn" ? COLORS.crimson : COLORS.slateLight}` }}>{note.text}</p>}
            <p style={{ fontSize: "14px", color: COLORS.slate, lineHeight: 1.75, fontWeight: "300", margin: "16px 0 12px" }}>{band.what}</p>
            <div style={{ background: band.bg, borderRadius: "6px", padding: "14px 16px", marginBottom: "16px" }}>
              <p style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "2px", color: band.color, textTransform: "uppercase", margin: "0 0 8px" }}>What this looks like</p>
              <p style={{ fontSize: "13px", lineHeight: 1.75, margin: 0, fontWeight: "300" }}>{band.examples}</p>
            </div>
            <p style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "2px", color: p.color, textTransform: "uppercase", margin: "0 0 10px" }}>How to act on it</p>
            <ol style={{ margin: 0, paddingLeft: "20px" }}>
              {band.how.map((h, i) => (<li key={i} style={{ fontSize: "14px", lineHeight: 1.7, marginBottom: "8px", fontWeight: "300" }}>{h}</li>))}
            </ol>
          </div>
        );
      })}

      {unlocked && (
        <button className="no-print" onClick={() => window.print()} style={{ marginTop: "10px", padding: "14px 28px", background: COLORS.ink, color: COLORS.white, border: "none", borderRadius: "4px", fontWeight: "700", fontSize: "12px", letterSpacing: "1.5px", textTransform: "uppercase", cursor: "pointer", fontFamily: "'Inter', sans-serif" }}>
          Print / Save PDF
        </button>
      )}
    </>
  );
}