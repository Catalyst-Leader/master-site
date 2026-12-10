import { useState } from "react";

const COLORS = {
  cream: "#F7F2E9", white: "#FFFFFF", blush: "#F3E7E2",
  crimson: "#A4283A", crimsonDark: "#7E1E2C", ink: "#2A2521",
  slate: "#7A7268", slateLight: "#A8A096", border: "rgba(42,37,33,0.10)",
};

const PILLARS = [
  { name: "Healthy Heart", sub: "Vision · Purpose · Conviction · Energy", color: "#A4283A", light: "#F5EAEC",
    desc: "Vision, purpose, conviction, and energy — the inner drive that gives the work meaning." },
  { name: "Healthy Relationships", sub: "Trust · Safety · Care · Culture", color: "#2E5278", light: "#EBF0F7",
    desc: "Trust, safety, care, and culture — how people treat and invest in one another." },
  { name: "Healthy Systems", sub: "Clarity · Accountability · Structure · Follow-through", color: "#2A5C3A", light: "#E8F2EB",
    desc: "Clarity, accountability, structure, and follow-through — the infrastructure that holds the work together." },
];

export const GUIDE = {
  "Healthy Heart": [
    {
      range: "22–25", label: "Thriving", color: "#2A5C3A", bg: "#E8F2EB",
      what: "Your team knows why they exist and they're energized by it. The mission is personal — not just positional.",
      examples: "Team members naturally connect tasks back to the mission without being prompted. New people get absorbed into the vision quickly. People volunteer for extra work because they believe in the outcome, not just because it's assigned.",
      how: [
        "Start every team meeting with a 'mission moment' — one person shares a story of how the work mattered this week.",
        "Document your culture in writing before it lives only in people's heads. Write down what makes your team feel alive.",
        "When you hire, evaluate mission fit as aggressively as skill fit. Ask: 'What draws you to this specific work?'",
        "Celebrate wins by naming what they mean — not just what was accomplished but why it mattered.",
      ],
    },
    {
      range: "18–21", label: "Healthy", color: "#3A7A4A", bg: "#EAF5EE",
      what: "The direction is clear and most people are bought in. Watch for quiet drift — conviction erodes slowly and silently.",
      examples: "The leader regularly references the mission in team communications. Most people can explain why their role matters but it requires some thought. New initiatives get buy-in from most, but not all.",
      how: [
        "Run a monthly 'connection meeting' — not about tasks, about vision. Ask: 'What felt most meaningful about our work this month?'",
        "Use wins and milestones to reconnect people to the bigger picture. Don't just celebrate the result — name what it means.",
        "Start a team habit of asking 'why does this matter?' before launching a new project or initiative.",
        "Identify the two or three people who carry the most conviction and invest in them as culture carriers.",
      ],
    },
    {
      range: "14–17", label: "Growing", color: "#8B6935", bg: "#F7F1E8",
      what: "There's purpose here but it's not fully shared. Some people are genuinely invested — others are just showing up.",
      examples: "There's a vision statement somewhere but people don't naturally reference it. The leader carries the mission almost alone in meetings. Some team members have clearly checked out at the mission level while still completing tasks.",
      how: [
        "Start with the people who ARE energized — build outward from them, not inward from the cynical.",
        "Host a round-table conversation: 'What made you want to be part of this team? What would make you proud of what we're building?' Listen more than you speak.",
        "Make the vision more concrete and specific — vague purpose doesn't inspire, it exhausts. Name what winning actually looks like.",
        "Create one weekly ritual that connects the work to purpose — even a two-minute check-in at the start of the week.",
      ],
    },
    {
      range: "10–13", label: "Needs Attention", color: "#A4283A", bg: "#F5EAEC",
      what: "The team is running on effort but not on conviction. People may be producing but they're not inspired.",
      examples: "Team members complete tasks without asking why. Meetings feel transactional and exhausting. Leadership frequently re-motivates but it doesn't last. There may be quiet cynicism beneath the surface.",
      how: [
        "Stop announcing the vision and start discovering it together. The problem isn't communication — it's ownership.",
        "Have honest one-on-one conversations: 'What would make this feel worth it for you?' and actually act on what you hear.",
        "Hold a team conversation where you name reality: 'I think we've lost some of the why — I want to find it again with you.' Honesty creates more trust than optimism.",
        "Consider whether the vision itself needs to be updated. Sometimes the mission has outgrown its original language.",
      ],
    },
    {
      range: "5–9", label: "At Risk", color: "#7E1E2C", bg: "#F0E5E8",
      what: "Your team has lost the thread. Direction is unclear, energy is low, and people may be looking for the exit.",
      examples: "Team members are quiet about the future. Turnover is increasing or you're seeing disengagement. People do the minimum and leave. Some may already be job hunting.",
      how: [
        "Don't skip to motivation — go to honesty first. A pep talk won't fix this.",
        "Ask in small groups or one-on-one: 'What would need to change for this to feel worth showing up for?' Be prepared to hear hard things.",
        "If YOU as the leader have lost conviction, address that first — your team already knows it.",
        "Consider bringing in a neutral outside voice — a coach, facilitator, or trusted advisor — to help you find the reset point. Some conversations need a third party to be safe.",
      ],
    },
  ],
  "Healthy Relationships": [
    {
      range: "22–25", label: "Thriving", color: "#2A5C3A", bg: "#E8F2EB",
      what: "Your team actually knows and cares for each other — and it shows in how they work. This culture is worth protecting.",
      examples: "Team members check in on each other outside of meetings. Disagreements happen openly and resolve cleanly. People celebrate each other's wins unprompted. New members feel genuinely welcomed, not just onboarded.",
      how: [
        "Create onboarding rituals that prioritize relationship over process — assign a team 'connector,' not just a task list.",
        "Protect your culture during growth — it doesn't transfer automatically when new people join.",
        "Document what you do that creates this. Write down the norms, rituals, and habits so they can survive turnover.",
        "Celebrate relational health explicitly — name it publicly, not just task performance.",
      ],
    },
    {
      range: "18–21", label: "Healthy", color: "#3A7A4A", bg: "#EAF5EE",
      what: "Relationships are generally good and trust exists. There's room to go deeper — from functional to genuinely connected.",
      examples: "People work well together and conflicts don't linger. Most people feel comfortable speaking up. There's warmth on the team, but it mostly surfaces in task contexts.",
      how: [
        "Create intentional connection outside of work — a team meal, a shared experience, a learning moment together.",
        "Ask yourself: 'Who on our team do I know least well?' Invest there specifically.",
        "Introduce a personal check-in at the start of meetings — 'One word for how you're showing up today.' It takes 90 seconds and changes the room.",
        "Use your team's Design Code profiles to have a working-styles conversation. Understanding how each person is wired builds empathy fast.",
      ],
    },
    {
      range: "14–17", label: "Growing", color: "#8B6935", bg: "#F7F1E8",
      what: "People are collegial but not truly connected. There's politeness where there should be honesty.",
      examples: "Meetings feel professional but not warm. Hard conversations get softened or avoided. People are friendly but don't really know each other's lives. Conflicts tend to get managed rather than resolved.",
      how: [
        "Host a team dinner with a 'no work talk' rule. You'll learn more in two hours than two months of meetings.",
        "Model vulnerability — share something personal first so others feel safe to do the same. The leader always sets the depth ceiling.",
        "Introduce a structured check-in question at every meeting: 'What's one thing outside of work you're carrying right now?' Keep it optional but offer it.",
        "Have a direct conversation about conflict norms: 'How do we want to handle disagreement on this team?' Most teams have never had this conversation.",
      ],
    },
    {
      range: "10–13", label: "Needs Attention", color: "#A4283A", bg: "#F5EAEC",
      what: "Trust is thin, conflict is being avoided, and people are protecting themselves more than serving the team.",
      examples: "There's visible tension in meetings that no one names. Complaints get made to the leader rather than directly between people. Collaboration requires intervention. The energy in the room is guarded.",
      how: [
        "Name what's in the room: 'I've noticed things feel heavier than they used to — I want to understand why.' Naming it gives people permission to be honest.",
        "Identify the most specific tension point and address it directly — don't try to fix culture in general, fix the particular thing that broke.",
        "Consider bringing in a neutral facilitator for a team conversation if you're too close to the dynamic to lead it yourself.",
        "Have individual conversations before the group conversation. You need to know where people actually are before you bring them together.",
      ],
    },
    {
      range: "5–9", label: "At Risk", color: "#7E1E2C", bg: "#F0E5E8",
      what: "The relational foundation is broken. People may be present in body but they've checked out of each other.",
      examples: "Team members are cordial but disconnected. There may be gossip, cliques, or ongoing unresolved conflict. Collaboration requires constant intervention. People do their jobs in silos.",
      how: [
        "Don't try to fix this with a team activity. Relationship repair requires direct conversation about what happened — not a distraction from it.",
        "Identify the specific trust breach and address it head-on. What broke? Who was involved? That's where to start.",
        "Have individual conversations with each person before attempting a group conversation. You need an honest picture first.",
        "Ask each person privately: 'What would it take for you to trust this team again?' The answers will tell you what the repair path looks like.",
      ],
    },
  ],
  "Healthy Systems": [
    {
      range: "22–25", label: "Thriving", color: "#2A5C3A", bg: "#E8F2EB",
      what: "Your team runs on clarity and consistency. People know their lanes, follow through, and the structure serves the mission.",
      examples: "Every team member can explain their role without hesitation. Deadlines are met consistently without heroics. Meetings have clear agendas and outcomes. The work doesn't collapse when someone is out.",
      how: [
        "Document your systems before they exist only in people's heads. Tribal knowledge is a liability.",
        "Build succession planning into roles — who would step in if this person left tomorrow? Plan for it now.",
        "Run a quarterly 'systems audit' — each team member reviews their own lane for gaps, redundancies, or single points of failure.",
        "Stay ahead of growth. The structure that works for a team of 5 will break at 12. Redesign before you have to.",
      ],
    },
    {
      range: "18–21", label: "Healthy", color: "#3A7A4A", bg: "#EAF5EE",
      what: "Things generally work and accountability is present. There may be gaps that haven't surfaced yet.",
      examples: "Most things get done and accountability is generally present. Occasionally something falls through the cracks but it gets caught. Roles are mostly clear but there are some grey areas.",
      how: [
        "Identify the grey areas in role clarity and name them explicitly. Write down: 'This is owned by __, shared with __, and not owned by __.'",
        "Ask each team member: 'What's the one thing that could fall through the cracks if you were out for a week?' Build a process around that thing.",
        "Audit your meetings — are they producing decisions and action, or just consuming time? Cut what isn't working.",
        "Make accountability visible. A simple shared tracker — even a whiteboard — changes behavior more than reminders do.",
      ],
    },
    {
      range: "14–17", label: "Growing", color: "#8B6935", bg: "#F7F1E8",
      what: "There are structures in place but gaps keep surfacing. The same things keep falling through the cracks.",
      examples: "There's a general sense of who does what, but it's not formalized. Follow-through depends heavily on the individual. One or two people carry an outsized load. Some things consistently get dropped.",
      how: [
        "Start with a role clarity exercise: each person writes down what they own, what they share, and what's not theirs. Do it as a team and compare. The gaps will be immediately visible.",
        "Introduce a weekly team sync — even 15 minutes — that creates a predictable accountability rhythm. Consistency matters more than length.",
        "Implement a simple 'who, what, when' commitment at the end of every meeting. Three columns. No meeting ends without it.",
        "Identify the one thing that consistently falls through the cracks and build one specific process around just that thing.",
      ],
    },
    {
      range: "10–13", label: "Needs Attention", color: "#A4283A", bg: "#F5EAEC",
      what: "The team is running on effort and memory. A lot depends on one or two people holding everything together.",
      examples: "The same things keep breaking. Meetings feel reactive and unstructured. The leader has to chase follow-up. Some team members don't know what others are working on. Urgency is the default mode.",
      how: [
        "Stop adding new initiatives and fix the foundation first. You cannot build on a broken infrastructure.",
        "Do a 'workflow audit' — where does work get stuck or dropped? Map it out on a whiteboard. The pattern will become obvious.",
        "Implement one accountability tool immediately: a shared task tracker, a weekly standup, or a simple written commitment at the end of every meeting. Pick one and be consistent.",
        "Identify your most critical operational gap — the thing that, if it broke, would hurt the most — and build a system around that specifically.",
      ],
    },
    {
      range: "5–9", label: "At Risk", color: "#7E1E2C", bg: "#F0E5E8",
      what: "There is no reliable system underneath this team. Everything is reactive. Even your best people can't sustain this.",
      examples: "Chaos is the normal state. Deadlines regularly slip. Responsibilities overlap or have critical gaps. The leader is constantly in firefighting mode. New work gets dropped on already overloaded people.",
      how: [
        "You can't fix everything at once — identify your single most critical operational gap and start there. One thing.",
        "Consider whether you have the right people in the right roles. Sometimes systemic chaos is also a fit problem.",
        "Bring in or appoint someone with a Builder or Executor profile (Design Code) to help design the infrastructure. Some people are wired for this — find them.",
        "Have a direct conversation with your team: 'Our systems aren't holding us. I want to fix this together — what's costing you the most time and energy right now?' Start with what they name.",
      ],
    },
  ],
};

export default function ExpandedGuide() {
  const [activeTab, setActiveTab] = useState(0);
  const [openBand, setOpenBand] = useState(null);
  const activePillar = PILLARS[activeTab];
  const activeBands  = GUIDE[activePillar.name];

  return (
      <div style={{ background: COLORS.blush, padding: "80px 24px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
            <div style={{ width: "32px", height: "1px", background: COLORS.crimson }} />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", fontWeight: "600", letterSpacing: "3px", color: COLORS.crimson, textTransform: "uppercase" }}>Score Interpretation Guide</span>
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(24px, 4vw, 36px)", fontWeight: "700", color: COLORS.ink, lineHeight: 1.2, letterSpacing: "-0.5px", margin: "0 0 10px", maxWidth: "640px" }}>
            What your scores actually mean — and how to act on them.
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", color: COLORS.slate, lineHeight: 1.75, fontWeight: "300", margin: "0 0 36px", maxWidth: "620px" }}>
            The printable guide gives you the essentials. This expanded version goes deeper — real-world examples of what each score looks like on a team and specific ideas for how to actually implement the suggestions.
          </p>

          {/* Pillar tabs */}
          <div style={{ display: "flex", gap: "0", marginBottom: "28px", border: `1px solid ${COLORS.border}`, borderRadius: "6px", overflow: "hidden", background: COLORS.white }}>
            {PILLARS.map((p, i) => (
              <button key={p.name} onClick={() => { setActiveTab(i); setOpenBand(null); }} style={{
                flex: 1, padding: "14px 12px", background: activeTab === i ? p.color : "transparent",
                border: "none", cursor: "pointer", transition: "all 0.2s",
                borderRight: i < 2 ? `1px solid ${COLORS.border}` : "none",
              }}>
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "13px", fontWeight: "700", color: activeTab === i ? "#FFFFFF" : COLORS.slate, margin: 0, lineHeight: 1.3 }}>
                  {p.name.replace("Healthy ", "")}
                </p>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", color: activeTab === i ? "rgba(255,255,255,0.7)" : COLORS.slateLight, margin: "3px 0 0", display: "none" }}
                  className="tab-sub">{p.sub.split(" · ")[0]}</p>
              </button>
            ))}
          </div>

          {/* Active pillar label */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
            <div style={{ width: "5px", height: "22px", background: activePillar.color, borderRadius: "2px" }} />
            <div>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "18px", fontWeight: "700", color: COLORS.ink, margin: 0 }}>{activePillar.name}</p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: COLORS.slateLight, margin: 0 }}>{activePillar.sub}</p>
            </div>
          </div>

          {/* Band cards */}
          {activeBands.map((band, i) => (
            <div key={band.range} style={{ background: COLORS.white, borderRadius: "8px", marginBottom: "10px", border: `1.5px solid ${openBand === i ? activePillar.color : COLORS.border}`, overflow: "hidden", transition: "border-color 0.2s" }}>
              <button onClick={() => setOpenBand(openBand === i ? null : i)} style={{ width: "100%", display: "flex", alignItems: "center", gap: "14px", padding: "18px 20px", background: openBand === i ? band.bg : "transparent", border: "none", cursor: "pointer", textAlign: "left" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "3px" }}>
                    <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "15px", fontWeight: "700", color: COLORS.ink }}>{band.label}</span>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", fontWeight: "700", color: band.color, background: band.bg, border: `1px solid ${band.color}30`, padding: "2px 10px", borderRadius: "10px" }}>{band.range}</span>
                  </div>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: COLORS.slate, margin: 0, lineHeight: 1.5, fontWeight: "300" }}>{band.what}</p>
                </div>
                <span style={{ fontSize: "20px", color: activePillar.color, fontWeight: "300", marginLeft: "auto", flexShrink: 0 }}>{openBand === i ? "−" : "+"}</span>
              </button>

              {openBand === i && (
                <div style={{ padding: "0 20px 24px" }}>
                  {/* What it looks like */}
                  <div style={{ background: band.bg, borderRadius: "6px", padding: "14px 16px", marginBottom: "18px" }}>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", fontWeight: "700", letterSpacing: "2px", color: band.color, textTransform: "uppercase", margin: "0 0 8px" }}>What This Looks Like</p>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: COLORS.ink, lineHeight: 1.75, margin: 0, fontWeight: "300" }}>{band.examples}</p>
                  </div>

                  {/* How to act on it */}
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", fontWeight: "700", letterSpacing: "2px", color: activePillar.color, textTransform: "uppercase", margin: "0 0 12px" }}>How To Act On It</p>
                  <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                    {band.how.map((h, hi) => (
                      <li key={hi} style={{ display: "flex", gap: "12px", marginBottom: "12px", alignItems: "flex-start" }}>
                        <span style={{ width: "22px", height: "22px", borderRadius: "50%", background: activePillar.color, color: "#FFFFFF", fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "1px" }}>{hi + 1}</span>
                        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: COLORS.ink, lineHeight: 1.7, margin: 0, fontWeight: "300" }}>{h}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
  );
}