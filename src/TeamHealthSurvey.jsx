import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { QUESTIONS } from "./teamHealthData.js";
import { thApi } from "./licenseAccess.js";

const COLORS = {
  cream: "#F7F2E9", white: "#FFFFFF", crimson: "#A4283A", ink: "#2A2521",
  slate: "#7A7268", slateLight: "#A8A096", border: "rgba(42,37,33,0.10)",
};
const LABELS = ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"];

function SparkMark({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <path d="M14 1 L24 14 L14 27 L4 14 Z" fill="none" stroke={COLORS.crimson} strokeWidth="1.5" />
      <path d="M14 7 L19 14 L14 21 L9 14 Z" fill={COLORS.crimson} />
    </svg>
  );
}

export default function TeamHealthSurvey() {
  const { id } = useParams();
  const doneKey = `catalyst_th_done_${id}`;
  const [teamName, setTeamName] = useState("");
  const [state, setState] = useState("loading"); // loading | ready | notfound | done | error
  const [answers, setAnswers] = useState(Array(QUESTIONS.length).fill(0));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@300;400;500;600;700&display=swap";
    document.head.appendChild(link);
    try { if (localStorage.getItem(doneKey)) { setState("done"); } } catch (e) { /* ignore */ }
    thApi("info", { id }).then((r) => {
      if (r.ok) { setTeamName(r.data.team_name); setState((s) => (s === "done" ? s : "ready")); }
      else if (r.status === 404) setState("notfound");
      else setState("error");
    });
  }, [id, doneKey]);

  const answered = answers.filter(Boolean).length;
  const complete = answered === QUESTIONS.length;

  const submit = async () => {
    setBusy(true); setError("");
    const r = await thApi("submit", { id, answers });
    setBusy(false);
    if (r.ok) {
      try { localStorage.setItem(doneKey, "1"); } catch (e) { /* ignore */ }
      setState("done");
    } else {
      setError("Something went wrong sending your answers. Please try again.");
    }
  };

  const shell = (children) => (
    <div style={{ background: COLORS.cream, minHeight: "100vh", fontFamily: "'Inter', sans-serif", color: COLORS.ink }}>
      <div style={{ padding: "18px 24px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", gap: "10px" }}>
        <SparkMark />
        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "14px", fontWeight: "700", letterSpacing: "0.5px" }}>
          CATALYST <span style={{ color: COLORS.slate, fontWeight: "400" }}>LEADERSHIP CO.</span>
        </span>
      </div>
      <div style={{ maxWidth: "640px", margin: "0 auto", padding: "40px 20px 80px" }}>{children}</div>
    </div>
  );

  if (state === "loading") return shell(<p style={{ color: COLORS.slate }}>Loading…</p>);
  if (state === "notfound") return shell(<p style={{ color: COLORS.slate, lineHeight: 1.7 }}>This survey link isn't valid. Please ask your team leader for a fresh link.</p>);
  if (state === "error") return shell(<p style={{ color: COLORS.slate, lineHeight: 1.7 }}>We couldn't load the survey right now. Please try again in a moment.</p>);
  if (state === "done") {
    return shell(
      <div style={{ textAlign: "center", paddingTop: "40px" }}>
        <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "30px", letterSpacing: "-0.8px", margin: "0 0 12px" }}>Thank you.</h1>
        <p style={{ color: COLORS.slate, lineHeight: 1.75, fontWeight: "300", margin: 0 }}>
          Your answers were sent anonymously. Your honesty helps your team grow healthier — you can close this page.
        </p>
      </div>
    );
  }

  return shell(
    <>
      <p style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "3px", color: COLORS.crimson, textTransform: "uppercase", margin: "0 0 12px" }}>Team Health Diagnostic</p>
      <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(26px, 6vw, 34px)", fontWeight: "700", letterSpacing: "-0.8px", lineHeight: 1.15, margin: "0 0 14px" }}>{teamName}</h1>
      <p style={{ color: COLORS.slate, lineHeight: 1.75, fontWeight: "300", margin: "0 0 12px" }}>
        Rate each statement based on your honest experience of this team, not how things should be. It takes about 5 minutes.
      </p>
      <p style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: "6px", padding: "14px 16px", fontSize: "13px", color: COLORS.slate, lineHeight: 1.7, margin: "0 0 32px" }}>
        <strong style={{ color: COLORS.ink }}>This is anonymous.</strong> No name, email, or personal details are collected. Your leader only sees combined team averages, and only once several people have responded.
      </p>

      {QUESTIONS.map((q, i) => (
        <div key={i} style={{ padding: "22px 0", borderTop: `1px solid ${COLORS.border}` }}>
          <p style={{ fontSize: "15px", lineHeight: 1.65, margin: "0 0 14px" }}>
            <span style={{ color: COLORS.slateLight, fontWeight: "600", marginRight: "8px" }}>{i + 1}.</span>{q}
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "8px" }}>
            {[1, 2, 3, 4, 5].map((n) => {
              const on = answers[i] === n;
              return (
                <button key={n} onClick={() => setAnswers((a) => a.map((v, j) => (j === i ? n : v)))}
                  aria-label={`${n} — ${LABELS[n - 1]}`}
                  style={{ padding: "14px 0", borderRadius: "6px", cursor: "pointer", fontFamily: "'Space Grotesk', sans-serif", fontSize: "16px", fontWeight: "700",
                    border: `1.5px solid ${on ? COLORS.crimson : COLORS.border}`, background: on ? COLORS.crimson : COLORS.white, color: on ? COLORS.white : COLORS.ink }}>
                  {n}
                </button>
              );
            })}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: COLORS.slateLight, marginTop: "6px" }}>
            <span>Strongly disagree</span><span>Strongly agree</span>
          </div>
        </div>
      ))}

      <div style={{ borderTop: `1px solid ${COLORS.border}`, paddingTop: "28px" }}>
        <p style={{ fontSize: "13px", color: COLORS.slate, margin: "0 0 14px" }}>{answered} of {QUESTIONS.length} answered</p>
        <button onClick={submit} disabled={!complete || busy}
          style={{ width: "100%", padding: "18px", background: COLORS.crimson, color: COLORS.white, border: "none", borderRadius: "4px", cursor: complete && !busy ? "pointer" : "not-allowed",
            fontFamily: "'Inter', sans-serif", fontSize: "13px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", opacity: complete && !busy ? 1 : 0.5 }}>
          {busy ? "Sending…" : "Submit Anonymously"}
        </button>
        {error && <p style={{ color: COLORS.crimson, fontSize: "13px", margin: "12px 0 0" }}>{error}</p>}
      </div>
    </>
  );
}