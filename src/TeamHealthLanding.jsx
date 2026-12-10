import { useEffect } from "react";
import { TEAM_HEALTH_GUMROAD_URL } from "./licenseAccess.js";

const COLORS = {
  cream: "#F7F2E9", white: "#FFFFFF", blush: "#F3E7E2",
  crimson: "#A4283A", crimsonDark: "#7E1E2C", ink: "#2A2521",
  slate: "#7A7268", slateLight: "#A8A096", border: "rgba(42,37,33,0.10)",
};

function SparkMark({ size = 22, color = COLORS.crimson }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <path d="M14 1 L24 14 L14 27 L4 14 Z" fill="none" stroke={color} strokeWidth="1.5" />
      <path d="M14 7 L19 14 L14 21 L9 14 Z" fill={color} />
    </svg>
  );
}

const PILLARS = [
  { name: "Healthy Heart", sub: "Vision · Purpose · Conviction · Energy", color: "#A4283A", light: "#F5EAEC",
    desc: "Vision, purpose, conviction, and energy — the inner drive that gives the work meaning." },
  { name: "Healthy Relationships", sub: "Trust · Safety · Care · Culture", color: "#2E5278", light: "#EBF0F7",
    desc: "Trust, safety, care, and culture — how people treat and invest in one another." },
  { name: "Healthy Systems", sub: "Clarity · Accountability · Structure · Follow-through", color: "#2A5C3A", light: "#E8F2EB",
    desc: "Clarity, accountability, structure, and follow-through — the infrastructure that holds the work together." },
];

const STEPS = [
  { number: "01", title: "Start an Online Session",
    desc: "Unlock the diagnostic with your access code, name your team, and start a session. It takes under a minute and gives you a private dashboard." },
  { number: "02", title: "Share One Link with Your Team",
    desc: "Send the team link by text, email, or chat. Everyone answers 15 statements on their phone or computer in about 5 minutes. It is completely anonymous, and they never see results." },
  { number: "03", title: "Answer as the Leader",
    desc: "On your dashboard, rate the same 15 statements honestly about your team, so you can see how your read compares to theirs." },
  { number: "04", title: "See the Results Side by Side",
    desc: "Once at least 3 team members respond, you see your score next to your team's average for each pillar, with a note on any gap between how you and your team see things." },
  { number: "05", title: "Read the Guidance with Your Team",
    desc: "Each pillar comes with a written diagnosis and specific next steps for its score band. Use it to start the real conversation." },
  { number: "06", title: "Or Run It on Paper",
    desc: "Prefer a room full of people with pens? Open the print kit: participant worksheets, a facilitator tally sheet, and the interpretation guide, ready to print or save as a PDF." },
];

function BuyBlock() {
  const buyHref = TEAM_HEALTH_GUMROAD_URL || "/#contact";
  const external = !!TEAM_HEALTH_GUMROAD_URL;
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
        <a href={buyHref} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "16px 32px", background: COLORS.crimson, color: COLORS.white, fontFamily: "'Inter', sans-serif", fontSize: "13px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", textDecoration: "none", borderRadius: "4px" }}>
          Get the Diagnostic · $29 <span>→</span>
        </a>
        <a href="/team-health/access" style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", fontWeight: "500", color: COLORS.slateLight, textDecoration: "underline", textUnderlineOffset: "4px" }}>
          Already purchased? Enter your access code
        </a>
      </div>
    </div>
  );
}

export default function TeamHealthLanding() {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@300;400;500;600;700&display=swap";
    document.head.appendChild(link);
  }, []);

  return (
    <div style={{ background: COLORS.cream, minHeight: "100vh", fontFamily: "'Inter', sans-serif" }}>

      {/* Nav */}
      <div style={{ background: "rgba(247,242,233,0.95)", backdropFilter: "blur(12px)", borderBottom: `1px solid ${COLORS.border}`, padding: "18px 24px", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <a href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
            <SparkMark />
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "15px", fontWeight: "700", color: COLORS.ink, letterSpacing: "0.5px" }}>
              CATALYST <span style={{ color: COLORS.slate, fontWeight: "400" }}>LEADERSHIP CO.</span>
            </span>
          </a>
          <a href="/" style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: COLORS.slate, textDecoration: "none", fontWeight: "500" }}>← Back to Home</a>
        </div>
      </div>

      {/* Hero */}
      <div style={{ background: COLORS.ink, padding: "72px 24px 64px" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "24px" }}>
            <div style={{ width: "32px", height: "1px", background: COLORS.crimson }} />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", fontWeight: "600", letterSpacing: "3px", color: COLORS.crimson, textTransform: "uppercase" }}>
              Premium Diagnostic · Catalyst Leadership Co.
            </span>
          </div>
          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(36px, 6vw, 56px)", fontWeight: "700", color: COLORS.cream, lineHeight: 1.05, letterSpacing: "-1.5px", margin: "0 0 20px" }}>
            Team Health Diagnostic
          </h1>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "18px", color: COLORS.slateLight, lineHeight: 1.75, fontWeight: "300", maxWidth: "580px", margin: "0 0 36px" }}>
            A diagnostic for leaders who want an honest picture of their team's health. Share one private link, your team answers anonymously, and you see your read side by side with theirs. Prefer paper? A print kit is included. Built around three pillars every healthy organization needs.
          </p>
          <BuyBlock />
        </div>
      </div>

      {/* 1. What Gets Measured */}
      <div style={{ background: COLORS.white, padding: "80px 24px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
            <div style={{ width: "32px", height: "1px", background: COLORS.crimson }} />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", fontWeight: "600", letterSpacing: "3px", color: COLORS.crimson, textTransform: "uppercase" }}>What Gets Measured</span>
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(24px, 4vw, 36px)", fontWeight: "700", color: COLORS.ink, lineHeight: 1.2, letterSpacing: "-0.5px", margin: "0 0 44px", maxWidth: "520px" }}>
            Three pillars. Fifteen statements. One honest picture.
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: "16px" }}>
            {PILLARS.map((p, i) => (
              <div key={p.name} style={{ background: p.light, borderRadius: "8px", padding: "28px", border: `1px solid ${COLORS.border}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
                  <div style={{ width: "5px", height: "22px", background: p.color, borderRadius: "2px" }} />
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", fontWeight: "700", letterSpacing: "2px", color: p.color, textTransform: "uppercase", margin: 0 }}>Pillar {i + 1}</p>
                </div>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "20px", fontWeight: "700", color: COLORS.ink, margin: "0 0 10px", letterSpacing: "-0.5px" }}>{p.name}</h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: COLORS.slate, lineHeight: 1.75, fontWeight: "300", margin: 0 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. What's Included */}
      <div style={{ background: COLORS.cream, padding: "80px 24px" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
            <div style={{ width: "32px", height: "1px", background: COLORS.crimson }} />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", fontWeight: "600", letterSpacing: "3px", color: COLORS.crimson, textTransform: "uppercase" }}>What's Included</span>
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(24px, 4vw, 36px)", fontWeight: "700", color: COLORS.ink, lineHeight: 1.2, letterSpacing: "-0.5px", margin: "0 0 36px" }}>
            Run it online or print it. Either way, you get the full picture.
          </h2>
          {[
            { page: "Online", title: "Online Team Session", desc: "Start a session, share one link, and your team answers anonymously on their phones. You answer too, then see your read side by side with your team's, with a written diagnosis and action steps for each pillar." },
            { page: "Online", title: "Expanded Interpretation Guide", desc: "Real-world examples of what each score looks like on a team, plus specific ideas for how to act on it, for every band in every pillar." },
            { page: "Print · 1", title: "Participant Worksheet", desc: "For group settings without devices: 15 statements rated 1–5, grouped by pillar. Each person fills this out independently, with a tally box at the bottom of each pillar section." },
            { page: "Print · 2", title: "Facilitator Tally Sheet", desc: "An anonymous grid for the facilitator to record each person's scores, calculate the team average per pillar, and see the overall results." },
            { page: "Print · 3", title: "Score Interpretation Guide", desc: "For every score band — Thriving, Healthy, Growing, Needs Attention, At Risk — across all three pillars: what the score means and specific next steps." },
          ].map((item, i) => (
            <div key={item.page} style={{ display: "flex", gap: "20px", padding: "24px 0", borderBottom: i < 4 ? `1px solid ${COLORS.border}` : "none" }}>
              <div style={{ background: COLORS.crimson, borderRadius: "6px", padding: "8px 12px", height: "fit-content", flexShrink: 0 }}>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", fontWeight: "700", letterSpacing: "1px", color: COLORS.white, textTransform: "uppercase", margin: 0, whiteSpace: "nowrap" }}>{item.page}</p>
              </div>
              <div>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "17px", fontWeight: "700", color: COLORS.ink, margin: "0 0 6px" }}>{item.title}</h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: COLORS.slate, lineHeight: 1.75, fontWeight: "300", margin: 0 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. How It Works */}
      <div style={{ background: COLORS.white, padding: "80px 24px" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
            <div style={{ width: "32px", height: "1px", background: COLORS.crimson }} />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", fontWeight: "600", letterSpacing: "3px", color: COLORS.crimson, textTransform: "uppercase" }}>How It Works</span>
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(24px, 4vw, 36px)", fontWeight: "700", color: COLORS.ink, lineHeight: 1.2, letterSpacing: "-0.5px", margin: "0 0 44px", maxWidth: "480px" }}>
            Six steps. Online or on paper.
          </h2>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {STEPS.map((step, i) => (
              <div key={step.number} style={{ display: "flex", gap: "24px", alignItems: "flex-start", paddingBottom: i < STEPS.length - 1 ? "32px" : "0", borderBottom: i < STEPS.length - 1 ? `1px solid ${COLORS.border}` : "none", paddingTop: i > 0 ? "32px" : "0" }}>
                <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: COLORS.ink, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "13px", fontWeight: "700", color: COLORS.cream }}>{step.number}</span>
                  </div>
                </div>
                <div style={{ paddingTop: "10px" }}>
                  <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "18px", fontWeight: "700", color: COLORS.ink, margin: "0 0 8px", letterSpacing: "-0.3px" }}>{step.title}</h3>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", color: COLORS.slate, lineHeight: 1.8, fontWeight: "300", margin: 0 }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ background: COLORS.ink, padding: "80px 24px" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(24px, 4vw, 36px)", fontWeight: "700", color: COLORS.cream, lineHeight: 1.2, letterSpacing: "-0.5px", margin: "0 0 16px" }}>
            Ready to run it with your team?
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "16px", color: COLORS.slateLight, lineHeight: 1.75, fontWeight: "300", margin: "0 0 36px" }}>
            One purchase, yours to keep. Run it online with as many teams as you like, or print it and save it as a PDF. No account required — your access code arrives by email right after checkout.
          </p>
          <div style={{ display: "flex", justifyContent: "center" }}><BuyBlock /></div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ background: COLORS.white, borderTop: `1px solid ${COLORS.border}`, padding: "28px 24px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <SparkMark size={16} />
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "13px", fontWeight: "700", color: COLORS.ink }}>
              CATALYST <span style={{ color: COLORS.slate, fontWeight: "400" }}>LEADERSHIP CO.</span>
            </span>
          </div>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: COLORS.slateLight, margin: 0 }}>
            Healthy Heart · Healthy Relationships · Healthy Systems
          </p>
        </div>
      </div>
    </div>
  );
}