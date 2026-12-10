import { useEffect } from "react";
import { useTeamHealthAccess } from "./licenseAccess.js";

import { PILLARS } from "./teamHealthData.js";

const BANDS = [
  {
    range: "22 – 25", label: "Thriving",
    H: {
      what: "Your team knows why they exist and they're energized by it. This is rare — most teams operate with activity but not conviction. You've built something worth protecting.",
      do: "Don't coast on it. Keep the mission visible and personal. Bring new members into the vision early and intentionally. Celebrate wins in a way that ties back to why you exist, not just what you accomplished.",
    },
    R: {
      what: "Your team actually knows and cares for each other — and it shows in how they work. Safety, honesty, and genuine investment in one another are present. This is a culture worth protecting and replicating.",
      do: "Document what you do that creates this. Don't let busyness erode it. Invest in keeping the depth as the team grows — connection doesn't scale automatically.",
    },
    S: {
      what: "Your team runs on clarity and consistency. People know their lanes, follow through reliably, and the structure serves the mission. This is the infrastructure that makes scaling possible.",
      do: "Audit periodically — the systems that got you here may not be built for where you're going. Stay ahead of the growth curve and update your structures before they break under new demands.",
    },
  },
  {
    range: "18 – 21", label: "Healthy",
    H: {
      what: "The direction is clear and most people are bought in. The mission is alive but it may be more present in leadership than it is in every seat at the table.",
      do: "Watch for quiet drift — conviction erodes slowly and silently. Keep connecting the day-to-day to the bigger picture. Run a regular 'why we exist' conversation so the vision stays everyone's, not just leadership's.",
    },
    R: {
      what: "Relationships are generally good and trust exists. People work well together and conflicts don't linger. There's room to go deeper — from function to genuine connection.",
      do: "Create consistent opportunities for people to connect outside of tasks. Deepen your investment in the individuals who seem most disconnected. The teams that do life together outperform the teams that only execute together.",
    },
    S: {
      what: "Things generally work and accountability is present. Your structure is functional but there may be gaps that haven't surfaced yet — usually because one or two strong people are holding things together.",
      do: "Identify the most fragile point in your current structure and shore it up before it breaks. What would fail if your strongest operator stepped away for a month? Start there.",
    },
  },
  {
    range: "14 – 17", label: "Growing",
    H: {
      what: "There's purpose here but it's not fully shared yet. Some people are genuinely invested — others are just showing up. The mission exists, but it hasn't become personal for everyone.",
      do: "Have individual conversations about what the mission means to each person. Identify who is most energized and build from them outward. Make the vision more concrete and specific — vague purpose doesn't inspire, it exhausts.",
    },
    R: {
      what: "People are collegial but not truly connected. There's politeness where there should be honesty, and cordial where there should be close. The relationships work functionally but don't go deep.",
      do: "Create a low-stakes environment for real conversation — a team dinner, an offsite, or a retreat. Be the first to be vulnerable as a leader. Model the depth you want to see.",
    },
    S: {
      what: "There are structures in place but gaps keep surfacing. Roles may be unclear, follow-through is inconsistent, or the rhythm is missing. The work gets done — but it costs more effort than it should.",
      do: "Pick one system to strengthen at a time. Start with role clarity: have each person write down what they believe their job is and compare notes. The gaps in that exercise will tell you everything you need to know.",
    },
  },
  {
    range: "10 – 13", label: "Needs Attention",
    H: {
      what: "The team is running on effort but not conviction. People may be producing, but they're not inspired. This is where burnout and quiet quitting begin — not with laziness but with lost meaning.",
      do: "Don't run another all-hands or send another vision email. Sit with your team in small groups or one-on-one and ask honest questions: What's making this feel heavy? What would make this feel worth it? Listen more than you speak.",
    },
    R: {
      what: "Trust is thin, conflict is being avoided, and people are protecting themselves more than serving the team. Something has been left unaddressed — and everyone knows it.",
      do: "Name what's in the room. Have the conversation you've been avoiding — the one that's been making everything else harder. Consider bringing in a facilitator if the tension is deep enough that you can't lead it yourself.",
    },
    S: {
      what: "The team is running on effort and memory rather than structure. A lot depends on one or two people holding everything together. This creates fragility — one departure or one hard season exposes it.",
      do: "Do a role clarity audit immediately. Establish a weekly team rhythm — even a 15-minute check-in creates accountability where there was none. Identify what's depending on one person and start building a backup.",
    },
  },
  {
    range: "5 – 9", label: "At Risk",
    H: {
      what: "Your team has lost the thread. Direction is unclear, energy is low, and people are likely disengaged or looking for the exit. This doesn't always look dramatic — sometimes it just looks like everyone going through the motions with nothing behind it.",
      do: "Stop adding to the workload and address the foundation first. Have a candid conversation about where you are as a team. Consider bringing in outside help — a coach, a facilitator, or a trusted advisor who can help you find the reset point.",
    },
    R: {
      what: "The relational foundation is broken. People may be present in body but they've checked out of each other. Without intentional repair, the work will continue to erode — no process improvement will fix a broken team.",
      do: "This requires a deliberate repair process, not a team activity. Identify what broke trust and address it directly — don't try to build over it. Consider whether the right people are still in the right roles.",
    },
    S: {
      what: "There is no reliable system underneath this team. Everything is reactive. Tasks fall through the cracks, roles are unclear, and accountability is inconsistent or absent.",
      do: "Stop and build before you grow. Appoint or hire someone with a Builder or Executor profile who can design the infrastructure your team needs. Operating in this zone long-term leads to burnout, critical errors, and losing your best people.",
    },
  },
];

function TeamHealthPrintContent() {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@300;400;500;600;700&display=swap";
    document.head.appendChild(link);
  }, []);

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", color: "#1A1A1A", background: "#FFFFFF" }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @media print {
          .no-print { display: none !important; }
          body { margin: 0; }
          .page { page-break-after: always; padding: 0.65in 0.75in !important; }
          .page:last-child { page-break-after: avoid; }
          @page { margin: 0; size: letter; }
        }
        @media screen {
          .page { max-width: 800px; margin: 0 auto 40px; padding: 60px; border: 1px solid #EDE8E0; }
        }
        .circle-row { display: flex; gap: 14px; margin-top: 6px; }
        .circle {
          width: 28px; height: 28px; border-radius: 50%;
          border: 1.5px solid #2A2521;
          display: flex; align-items: center; justify-content: center;
          font-family: 'Space Grotesk', sans-serif; font-size: 13px; font-weight: 600;
          flex-shrink: 0;
        }
        .q-row { display: flex; align-items: flex-start; justify-content: space-between; gap: 20px; padding: 12px 0; border-bottom: 1px solid #EDE8E0; }
        .q-row:last-of-type { border-bottom: none; }
        .tally-box { background: #F7F2E9; border: 1px solid #DDD8CE; border-radius: 6px; padding: 12px 16px; margin-top: 14px; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
        .tally-blank { border-bottom: 1.5px solid #2A2521; width: 28px; display: inline-block; text-align: center; }
        .band-row { border-bottom: 1px solid #EDE8E0; }
        .band-row:last-child { border-bottom: none; }
        .grid-cell { border: 1px solid #DDD8CE; padding: 10px 8px; text-align: center; }
        .grid-header { background: #F7F2E9; font-weight: 700; font-size: 11px; }
      `}</style>

      {/* ── SCREEN CONTROLS ───────────────────────────────────── */}
      <div className="no-print" style={{ background: "#2A2521", padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <a href="/team-health/access" style={{ color: "#A09890", fontFamily: "'Inter', sans-serif", fontSize: "13px", textDecoration: "none" }}>← Back</a>
          <span style={{ color: "#4A4844", fontSize: "13px" }}>|</span>
          <span style={{ color: "#F7F2E9", fontFamily: "'Space Grotesk', sans-serif", fontSize: "14px", fontWeight: "700" }}>Team Health Diagnostic — Print Version</span>
        </div>
        <button onClick={() => window.print()} style={{ background: "#A4283A", color: "#FFFFFF", border: "none", borderRadius: "4px", padding: "10px 22px", fontFamily: "'Inter', sans-serif", fontSize: "12px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", cursor: "pointer" }}>
          Print / Save PDF
        </button>
      </div>

      {/* ══════════════════════════════════════════════════════════
          PAGE 1 — PARTICIPANT WORKSHEET
      ══════════════════════════════════════════════════════════ */}
      <div className="page">
        {/* Header */}
        <div style={{ borderBottom: "3px solid #2A2521", paddingBottom: "18px", marginBottom: "22px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "12px" }}>
            <div>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", fontWeight: "700", letterSpacing: "2.5px", color: "#A09890", textTransform: "uppercase", marginBottom: "5px" }}>Catalyst Leadership Co.</p>
              <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "28px", fontWeight: "700", color: "#2A2521", letterSpacing: "-0.5px", lineHeight: 1.1 }}>Team Health Diagnostic</h1>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#7A7268", marginTop: "4px", fontWeight: "400" }}>Participant Worksheet</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "#A09890", marginBottom: "6px" }}>Date: __________________</p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "#A09890" }}>Team / Session: __________________</p>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div style={{ background: "#F7F2E9", border: "1px solid #DDD8CE", borderRadius: "6px", padding: "14px 18px", marginBottom: "22px" }}>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", fontWeight: "700", letterSpacing: "1.5px", color: "#A4283A", textTransform: "uppercase", marginBottom: "8px" }}>Instructions</p>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#3A3530", lineHeight: 1.75, fontWeight: "300" }}>
            Read each statement carefully and mark the number that best reflects your honest experience of this team.
            Answer based on how things actually are — not how you wish they were or think they should be.
            There are no right or wrong answers. Your honesty is what makes this useful.
          </p>
          <div style={{ display: "flex", gap: "20px", marginTop: "12px", flexWrap: "wrap" }}>
            {[["1","Strongly Disagree"],["2","Disagree"],["3","Neutral"],["4","Agree"],["5","Strongly Agree"]].map(([n, l]) => (
              <div key={n} style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                <div className="circle">{n}</div>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "#6B6258" }}>{l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pillars */}
        {PILLARS.map((pillar, pi) => (
          <div key={pillar.key} style={{ marginBottom: pi < 2 ? "24px" : "0" }}>
            {/* Pillar header */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px", paddingBottom: "8px", borderBottom: `2px solid ${pillar.color}` }}>
              <div style={{ width: "5px", height: "22px", background: pillar.color, borderRadius: "2px" }} />
              <div>
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "15px", fontWeight: "700", color: "#2A2521", margin: 0 }}>{pillar.name}</p>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", color: "#A09890", margin: 0, letterSpacing: "0.5px" }}>{pillar.sub}</p>
              </div>
            </div>

            {/* Questions */}
            {pillar.questions.map((q, qi) => (
              <div className="q-row" key={qi}>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12.5px", color: "#2A2521", lineHeight: 1.6, flex: 1, fontWeight: "400" }}>
                  <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", fontWeight: "700", color: "#A09890", marginRight: "8px" }}>{pi * 5 + qi + 1}.</span>
                  {q}
                </p>
                <div className="circle-row" style={{ flexShrink: 0 }}>
                  {[1,2,3,4,5].map(n => <div className="circle" key={n}>{n}</div>)}
                </div>
              </div>
            ))}

            {/* Tally box */}
            <div className="tally-box">
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", fontWeight: "700", color: pillar.color, textTransform: "uppercase", letterSpacing: "1px", marginRight: "4px" }}>
                {pillar.name} Score:
              </span>
              {[1,2,3,4,5].map(n => (
                <span key={n} style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#6B6258" }}>
                  <span className="tally-blank">&nbsp;</span>
                  {n < 5 ? <span style={{ margin: "0 2px" }}>+</span> : null}
                </span>
              ))}
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#6B6258", margin: "0 4px" }}>=</span>
              <span className="tally-blank">&nbsp;</span>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "#A09890", marginLeft: "4px" }}>/25</span>
            </div>
          </div>
        ))}
      </div>


      {/* ══════════════════════════════════════════════════════════
          PAGE 2 — FACILITATOR TALLY SHEET
      ══════════════════════════════════════════════════════════ */}
      <div className="page">
        <div style={{ borderBottom: "3px solid #2A2521", paddingBottom: "18px", marginBottom: "22px" }}>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", fontWeight: "700", letterSpacing: "2.5px", color: "#A09890", textTransform: "uppercase", marginBottom: "5px" }}>Catalyst Leadership Co. — Team Health Diagnostic</p>
          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "26px", fontWeight: "700", color: "#2A2521", letterSpacing: "-0.5px" }}>Facilitator Tally Sheet</h1>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#7A7268", marginTop: "4px" }}>For leader/facilitator use only. Collect participant worksheets and record each person's pillar scores below.</p>
        </div>

        {/* Instructions */}
        <div style={{ background: "#F7F2E9", border: "1px solid #DDD8CE", borderRadius: "6px", padding: "14px 18px", marginBottom: "22px" }}>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", fontWeight: "700", letterSpacing: "1.5px", color: "#A4283A", textTransform: "uppercase", marginBottom: "8px" }}>How To Calculate Team Average</p>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#3A3530", lineHeight: 1.75, fontWeight: "300" }}>
            1. Collect all participant worksheets. Record each person's score for each pillar in the columns below.<br />
            2. Add all scores in each row and divide by the number of participants to get the <strong>Team Average</strong>.<br />
            3. Use the Score Interpretation Guide (Page 3) to read what the team average means for each pillar.
          </p>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#6B6258", marginTop: "10px", fontStyle: "italic" }}>
            Example: Scores of 18, 21, 16, 20, 19 across 5 people → Total 94 ÷ 5 = <strong>18.8 → Round to 19 → Healthy</strong>
          </p>
        </div>

        {/* Session info */}
        <div style={{ display: "flex", gap: "32px", marginBottom: "20px", flexWrap: "wrap" }}>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#A09890" }}>Date: __________________________</p>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#A09890" }}>Team / Session: __________________________</p>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#A09890" }}>Number of Participants: _________</p>
        </div>

        {/* Tally grid */}
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px", marginBottom: "24px" }}>
          <thead>
            <tr>
              <th className="grid-cell grid-header" style={{ width: "130px", textAlign: "left", fontSize: "11px" }}>Pillar</th>
              {Array.from({ length: 10 }, (_, i) => (
                <th key={i} className="grid-cell grid-header" style={{ width: "48px", fontSize: "10px" }}>P{i + 1}</th>
              ))}
              <th className="grid-cell grid-header" style={{ width: "72px", fontSize: "11px", background: "#2A2521", color: "#F7F2E9" }}>Team Avg</th>
            </tr>
          </thead>
          <tbody>
            {PILLARS.map((pillar) => (
              <tr key={pillar.key}>
                <td className="grid-cell" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: "700", fontSize: "11px", color: pillar.color, lineHeight: 1.4 }}>
                  {pillar.name}<br />
                  <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: "400", fontSize: "10px", color: "#A09890" }}>(out of 25)</span>
                </td>
                {Array.from({ length: 10 }, (_, i) => (
                  <td key={i} className="grid-cell" style={{ height: "40px" }}></td>
                ))}
                <td className="grid-cell" style={{ background: "#F7F2E9", fontFamily: "'Space Grotesk', sans-serif", fontWeight: "700", fontSize: "13px" }}></td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Quick reference */}
        <div style={{ borderTop: "2px solid #2A2521", paddingTop: "16px" }}>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "2px", color: "#A09890", textTransform: "uppercase", marginBottom: "10px" }}>Quick Score Reference</p>
          <div style={{ display: "flex", gap: "0", border: "1px solid #DDD8CE", borderRadius: "6px", overflow: "hidden" }}>
            {[["22–25","Thriving","#2A5C3A"],["18–21","Healthy","#3A7A4A"],["14–17","Growing","#8B6935"],["10–13","Needs Attention","#A4283A"],["5–9","At Risk","#7E1E2C"]].map(([score, label, color]) => (
              <div key={score} style={{ flex: 1, padding: "10px 8px", textAlign: "center", borderRight: "1px solid #DDD8CE" }}>
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "13px", fontWeight: "700", color: "#2A2521", margin: "0 0 2px" }}>{score}</p>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", fontWeight: "700", color, margin: 0, letterSpacing: "0.5px" }}>{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div style={{ marginTop: "24px", paddingTop: "14px", borderTop: "1px solid #EDE8E0", display: "flex", justifyContent: "space-between" }}>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", color: "#C0B8B0" }}>Catalyst Leadership Co. · Team Health Diagnostic</p>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", color: "#C0B8B0" }}>Healthy Heart · Healthy Relationships · Healthy Systems</p>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════
          PAGE 3 — SCORE INTERPRETATION GUIDE
      ══════════════════════════════════════════════════════════ */}
      <div className="page">
        <div style={{ borderBottom: "3px solid #2A2521", paddingBottom: "18px", marginBottom: "24px" }}>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", fontWeight: "700", letterSpacing: "2.5px", color: "#A09890", textTransform: "uppercase", marginBottom: "5px" }}>Catalyst Leadership Co. — Team Health Diagnostic</p>
          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "26px", fontWeight: "700", color: "#2A2521", letterSpacing: "-0.5px" }}>Score Interpretation Guide</h1>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#7A7268", marginTop: "4px" }}>Find your score for each pillar below. Read what it means and what to do next.</p>
        </div>

        {PILLARS.map((pillar, pi) => (
          <div key={pillar.key} style={{ marginBottom: pi < 2 ? "28px" : "0" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
              <div style={{ width: "5px", height: "20px", background: pillar.color, borderRadius: "2px" }} />
              <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "15px", fontWeight: "700", color: "#2A2521" }}>{pillar.name}</h2>
            </div>

            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11.5px" }}>
              <thead>
                <tr>
                  <th className="grid-cell grid-header" style={{ width: "80px", textAlign: "center", color: pillar.color }}>Score</th>
                  <th className="grid-cell grid-header" style={{ width: "100px", textAlign: "center", color: pillar.color }}>Level</th>
                  <th className="grid-cell grid-header" style={{ textAlign: "left", color: pillar.color }}>What This Tells You</th>
                  <th className="grid-cell grid-header" style={{ textAlign: "left", color: pillar.color }}>What We Suggest You Do</th>
                </tr>
              </thead>
              <tbody>
                {BANDS.map((band, bi) => (
                  <tr key={bi} className="band-row">
                    <td className="grid-cell" style={{ textAlign: "center", fontFamily: "'Space Grotesk', sans-serif", fontWeight: "700", fontSize: "12px" }}>{band.range}</td>
                    <td className="grid-cell" style={{ textAlign: "center", fontFamily: "'Space Grotesk', sans-serif", fontWeight: "700", fontSize: "11px", color: pillar.color }}>{band.label}</td>
                    <td className="grid-cell" style={{ fontFamily: "'Inter', sans-serif", lineHeight: 1.55, color: "#3A3530", fontWeight: "300", fontSize: "11px" }}>{band[pillar.key].what}</td>
                    <td className="grid-cell" style={{ fontFamily: "'Inter', sans-serif", lineHeight: 1.55, color: "#3A3530", fontWeight: "300", fontSize: "11px" }}>{band[pillar.key].do}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TeamHealthPrint() {
  const status = useTeamHealthAccess();

  useEffect(() => {
    if (status === "denied") window.location.replace("/team-health/access");
  }, [status]);

  if (status !== "granted") {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#F7F2E9", fontFamily: "'Inter', sans-serif", color: "#7A7268", fontSize: "14px" }}>
        Checking your access…
      </div>
    );
  }
  return <TeamHealthPrintContent />;
}