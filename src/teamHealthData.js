// Shared by the print kit, the team survey and the leader dashboard.
// 15 statements: pillar-major order (Heart 0-4, Relationships 5-9, Systems 10-14).
export const PILLARS = [
  {
    key: "H",
    name: "Healthy Heart",
    sub: "Vision · Purpose · Conviction · Energy",
    color: "#A4283A",
    questions: [
      "Our team has a clear sense of why we exist beyond just the work we're assigned to do.",
      "There is genuine energy and belief in the direction we're headed — people aren't just going through the motions.",
      "Our team can articulate where we're going in the next 6–12 months without needing to check a document.",
      "When things get hard, our team leans in rather than checking out — the mission means something to them.",
      "Our team moves with clarity and intentionality — we don't just do the work, we understand why it matters.",
    ],
  },
  {
    key: "R",
    name: "Healthy Relationships",
    sub: "Trust · Safety · Care · Culture",
    color: "#2E5278",
    questions: [
      "People on our team feel genuinely known — not just as contributors but as human beings.",
      "Our team has the psychological safety to disagree, raise concerns, or admit failure without consequence.",
      "Conflict on our team gets addressed directly rather than avoided or talked about behind closed doors.",
      "People on this team genuinely care about each other's success — not just their own.",
      "Team members are leaving this season better than they came in — personally, not just professionally.",
    ],
  },
  {
    key: "S",
    name: "Healthy Systems",
    sub: "Clarity · Accountability · Structure · Follow-through",
    color: "#2A5C3A",
    questions: [
      "Everyone on our team knows their role and what success looks like in it.",
      "When we commit to something as a team, it gets done — follow-through is a consistent strength.",
      "We have a predictable rhythm — meetings, check-ins, feedback loops — that keeps everyone aligned.",
      "There are clear accountability structures so things don't fall through the cracks or land on one person.",
      "Our team has the right processes in place to handle what we're building without depending on heroics.",
    ],
  },
];

export const QUESTIONS = PILLARS.flatMap((p) => p.questions);