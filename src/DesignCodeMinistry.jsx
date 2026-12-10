import { useState, useEffect } from 'react';

// ─── DATA ───────────────────────────────────────────────────────────────────

const QUESTIONS = [
  {
    id: 1,
    profile: 'V',
    text: 'I often carry a sense of where our organization needs to go before that direction has been clearly named by anyone in leadership.',
  },
  {
    id: 2,
    profile: 'S',
    text: "I tend to remember specific details about people's lives — their struggles, their family situations, what they're carrying — long after the conversation ends.",
  },
  {
    id: 3,
    profile: 'B',
    text: 'When a new vision is shared, my mind almost immediately goes to: what structure, process, or system would need to exist to make this sustainable?',
  },
  {
    id: 4,
    profile: 'EQ',
    text: "I find myself more interested in what someone is becoming than in what they're currently going through — I'm always thinking about potential, not just present state.",
  },
  {
    id: 5,
    profile: 'E',
    text: "After any planning meeting, I'm often still mentally tracking what was committed to, who said they'd handle it, and when it's due.",
  },
  {
    id: 6,
    profile: 'A',
    text: 'I walk into a room and immediately sense how its atmosphere could be different — how it looks, sounds, and feels — before anything else registers.',
  },
  {
    id: 7,
    profile: 'C',
    text: "I'm regularly thinking 'who else should be in this conversation?' — I rarely experience a room or team as fully assembled.",
  },
  {
    id: 8,
    profile: 'B',
    text: "I feel genuine unease in an organization that runs on effort and personality alone — I want to see the system underneath that doesn't require heroics to hold together.",
  },
  {
    id: 9,
    profile: 'V',
    text: "I feel a low-level restlessness when a team is doing solid work but hasn't asked the deeper question: what could this actually become?",
  },
  {
    id: 10,
    profile: 'C',
    text: 'I move toward new people in a room without thinking about it — it feels more like instinct than effort.',
  },
  {
    id: 11,
    profile: 'S',
    text: "I can usually tell when someone isn't okay even when they're presenting well — something in the room shifts for me before anything is said.",
  },
  {
    id: 12,
    profile: 'A',
    text: 'I experience creative work — building an environment, designing a space, telling a story through sound or visuals — as a form of worship, not just skill.',
  },
  {
    id: 13,
    profile: 'E',
    text: 'I feel a quiet but real discomfort when commitments get dropped — not just frustration, but a kind of urgency to close the loop regardless of whether anyone else is tracking it.',
  },
  {
    id: 14,
    profile: 'EQ',
    text: "When I'm spending time with someone, I'm often internally scanning for what they're capable of that they haven't stepped into yet.",
  },
  {
    id: 15,
    profile: 'V',
    text: "I'm drawn more to building something new than improving something existing — I come alive at the beginning of things, less so in the maintenance of them.",
  },
  {
    id: 16,
    profile: 'E',
    text: "My energy comes from completing things, not designing them — I'd rather pick up a good plan and execute it than build a better one and hand it off.",
  },
  {
    id: 17,
    profile: 'EQ',
    text: 'I regularly create opportunities — stretch assignments, honest feedback conversations, small leadership moments — designed to develop people, not just get tasks done.',
  },
  {
    id: 18,
    profile: 'B',
    text: "I find real satisfaction in building something that keeps working after I've stepped back from managing it — a good system runs without me.",
  },
  {
    id: 19,
    profile: 'C',
    text: "When I meet someone new, I'm often already thinking about two or three people they need to know — my mind naturally works in introductions.",
  },
  {
    id: 20,
    profile: 'S',
    text: "When I sense someone pulling back or going quiet, I feel a quiet responsibility to move toward them — not because it's assigned to me, but because I can't not.",
  },
  {
    id: 21,
    profile: 'A',
    text: "Something in me is unsettled when the atmosphere of a gathering doesn't match its message — like the room is working against the truth being communicated.",
  },
  {
    id: 22,
    profile: 'EQ',
    text: "Success for me looks like the people I've poured into outgrowing what they thought was their ceiling.",
  },
  {
    id: 23,
    profile: 'C',
    text: "I've been told I make people feel like they were expected — even when they're brand new — like the room was already ready for them.",
  },
  {
    id: 24,
    profile: 'V',
    text: "When I encounter an organizational problem, my first instinct isn't to fix what's broken — it's to picture what a fully working version of this actually looks like.",
  },
  {
    id: 25,
    profile: 'B',
    text: 'I naturally think in frameworks — when I encounter complexity, I start sorting it into components, owners, timelines, and flows.',
  },
  {
    id: 26,
    profile: 'S',
    text: "People come to me when they're struggling, even in contexts where I have no formal care or leadership role — and I don't find that burdensome.",
  },
  {
    id: 27,
    profile: 'A',
    text: 'I believe the environment people step into shapes what they receive spiritually — and I feel a real sense of responsibility for that shaping.',
  },
  {
    id: 28,
    profile: 'E',
    text: "I've often become the de facto accountability person on a team even without that being my official role — because I genuinely can't let things fall through the cracks.",
  },
  {
    id: 29,
    profile: 'S',
    text: "Given the choice between going deep with one person who's struggling and working a room full of new faces, I'll almost always choose the deep conversation.",
  },
  {
    id: 30,
    profile: 'V',
    text: "People have said I make them believe something is possible even before there's evidence it can be done — and I've learned to accept that as part of my calling.",
  },
  {
    id: 31,
    profile: 'A',
    text: 'When the creative comes together exactly right — the sound, the light, the words, the moment — I experience it as an encounter with God, not just craft satisfaction.',
  },
  {
    id: 32,
    profile: 'EQ',
    text: "I feel a particular kind of grief when I see someone stuck in a role or season that's too small for what they're capable of — especially when they've accepted it.",
  },
  {
    id: 33,
    profile: 'B',
    text: "The thing that bothers me most about a poorly run organization isn't the chaos itself — it's that the chaos is almost always preventable if someone would just build the right structure.",
  },
  {
    id: 34,
    profile: 'C',
    text: "I get more energy in a growing, diverse crowd than a stable, close-knit one — new faces wake something up in me that familiarity alone doesn't.",
  },
  {
    id: 35,
    profile: 'E',
    text: "The version of leadership that concerns me most is one with beautiful vision and zero follow-through — people who can dream but consistently can't deliver.",
  },
  {
    id: 36,
    profile: 'EQ',
    text: "The thing that keeps me up at night isn't a task left undone — it's a person whose potential is sitting untouched and no one is calling it out.",
  },
  {
    id: 37,
    profile: 'C',
    text: 'Given the choice between investing deeply in one person over several months and opening doors for ten new people to find their place, I lean toward the ten.',
  },
  {
    id: 38,
    profile: 'V',
    text: "If I'm being honest, I'm more energized by casting direction than by executing plans, caring for individuals, building structures, or developing people — direction is where I come alive.",
  },
  {
    id: 39,
    profile: 'B',
    text: 'I feel most useful when I can take something ambiguous — a new role, a new initiative, an unclear process — and give it clear definition, structure, and shape.',
  },
  {
    id: 40,
    profile: 'S',
    text: "The version of organizational growth that concerns me most is one where numbers are rising but people aren't truly known — moving fast on the surface, shallow underneath.",
  },
  {
    id: 41,
    profile: 'A',
    text: "If I'm being honest, I'm more drawn to shaping how something is experienced than to defining where it's going, making sure it gets done, or developing the people inside it.",
  },
  {
    id: 42,
    profile: 'E',
    text: "When someone asks 'where are we on this?' I almost always already know the answer — and if I don't, I feel a genuine urgency to find out immediately.",
  },
];

const PROFILES = {
  V: {
    name: 'The Visionary',
    tagline: "Sees what others haven't yet.",
    pillar: 'Healthy Heart',
    color: '#4A7340',
    light: '#EEF5EA',
    mapPos: { x: 0, y: 1.0 },
    scripture: {
      verse: 'Write the vision and make it plain.',
      ref: 'Habakkuk 2:2',
    },
    thisIsYouIf:
      "You're always a few steps ahead in your thinking. You get bored with maintenance and come alive when something new is being born. People call you a dreamer — and you take it as a compliment. You don't just see what could be — you feel it. And you can't rest until others see it too.",
    description:
      "You carry the picture of what's possible and move people toward it. You're not always the loudest in the room, but you're always the furthest ahead in your thinking. You take risks others can't justify yet. You attract followers through conviction more than strategy. The mission grows in your presence because you make the impossible feel inevitable.",
    howYouLead: [
      'You lead by painting a picture others can inhabit before it exists',
      "You take risks others can't justify yet — and you're usually right",
      'You challenge the present reality by consistently pointing to a better one',
      'You attract people through conviction more than strategy or title',
      'You lead best when trusted with the horizon, not the day-to-day',
    ],
    whereYouThrive: [
      'Casting vision in large group settings',
      'Pioneering new initiatives, ventures, or expansions',
      'Strategic planning and direction-setting conversations',
      'Roles that require conviction and long-view thinking',
      'Speaking, presenting, and inspiring large groups',
    ],
    whatYouBring: [
      'The courage to say "we can" when everyone else is calculating the risk',
      'A picture of the future that gives sacrifice meaning',
      'Faith that functions as contagious energy in the room',
      'The willingness to be first — to take ground others will eventually walk on',
    ],
    watchOutFor: [
      'Dismissing practical concerns as lack of faith',
      'Moving to the next vision before the current one has been built out',
      'Creating a culture where only big ideas feel valuable',
      'Surrounding yourself only with people who agree with you',
      'Confusing momentum with progress',
    ],
    habits: [
      "Regular solitude and prayer to protect the clarity of what you're seeing",
      'Scheduled check-ins with a Shepherd or Connector to stay grounded in people',
      'Journaling or vision mapping — getting the picture out of your head and onto paper',
      "Accountability with an Executor who can tell you what's actually moving",
      'Seasons of review — looking back at what God has done before looking ahead',
    ],
    strength: 'Healthy Heart',
    risk: 'Healthy Relationships',
    growth: 'Healthy Systems',
  },
  B: {
    name: 'The Builder',
    tagline: 'Turns vision into structure.',
    pillar: 'Healthy Systems',
    color: '#2E5278',
    light: '#EBF2F7',
    mapPos: { x: 0.9, y: 0.55 },
    scripture: {
      verse:
        "He assigned every family their section — and turned one leader's dream into a whole city's work.",
      ref: 'Nehemiah 3',
    },
    thisIsYouIf:
      'When someone shares a big idea, your first instinct is "what would that actually look like?" You naturally break vision into steps. You feel unsettled when things are undefined. You\'re not trying to slow the vision down — you\'re trying to make sure it actually gets built.',
    description:
      'You hear the dream and immediately start asking "how." Systems, processes, repeatable rhythms — this is your native language. Where the Visionary paints the picture, you design the road. You protect the mission from depending on any one person\'s heroics. You are the reason what worked last year still works today.',
    howYouLead: [
      'You lead by creating clarity where there is ambiguity',
      'You hear the dream and immediately begin designing the road',
      'You ask "how" before anyone else does — not to challenge the vision but to honor it',
      "You protect the mission from depending on any one person's memory",
      'You lead best when given a vision and the authority to structure it',
    ],
    whereYouThrive: [
      'Designing organizational systems, pipelines, and processes',
      'Onboarding frameworks and training infrastructure',
      'Operations, administration, and project management',
      'Creating repeatable structures that outlast any individual leader',
      'Turning complexity into clarity',
    ],
    whatYouBring: [
      'The framework that turns a vision from a dream into a repeatable reality',
      'Sustainability — you are the reason this works next year, not just this Sunday',
      'Clarity that gives every other profile a track to run on',
      'The infrastructure that makes multiplication possible',
    ],
    watchOutFor: [
      "Valuing the system over the people it's meant to serve",
      'Creating processes that require a Builder to maintain them',
      'Resisting necessary change because it disrupts what you built',
      "Getting so focused on efficiency that you miss what's essential",
      'Building without asking the people who will live inside what you create',
    ],
    habits: [
      "Regularly checking in with people inside the systems you're building",
      'Asking "is this serving people or just satisfying process?" before finalizing',
      "Collaborating with a Visionary early — don't build in a vacuum",
      'Building in feedback loops so systems can improve over time',
      'Protecting time for your own spiritual health — Builders can run dry quietly',
    ],
    strength: 'Healthy Systems',
    risk: 'Healthy Relationships',
    growth: 'Healthy Heart',
  },
  E: {
    name: 'The Executor',
    tagline: 'Gets it across the finish line.',
    pillar: 'Healthy Systems',
    color: '#8C3A2C',
    light: '#F7EDEA',
    mapPos: { x: 0.9, y: -0.75 },
    scripture: {
      verse: 'Moses my servant is dead. Now get up.',
      ref: 'Joshua 1:2',
    },
    thisIsYouIf:
      "You feel physically uncomfortable when commitments aren't kept. You're the one still thinking about the task after the meeting ends. Completion is not just satisfying — it's necessary. You don't need the credit. You need the checkmark.",
    description:
      "You hear the plan and immediately start moving. Not redesigning it — moving. You are the reason things that were planned actually happen. In every serious team, you are the quiet engine. You don't usually get the most credit. But when you're not in the room, everyone feels it within a week.",
    howYouLead: [
      'You lead by holding the line — consistently, without fanfare',
      'You are the person the team looks to when it needs to know if something is actually moving',
      'You create accountability not through pressure but through example',
      'You follow up, follow through, and finish — every time',
      "You lead best when expectations are clear and you're trusted to drive them",
    ],
    whereYouThrive: [
      'Project management and organizational operations',
      'Launch teams and go-live execution',
      'Roles requiring consistent follow-up and accountability',
      'Managing timelines, deadlines, and deliverables',
      'Any environment where promises need to become results',
    ],
    whatYouBring: [
      'The reason things actually happen',
      'A culture of reliability that makes the whole team more trustworthy',
      'The muscle behind every milestone',
      'The gift of proof — you turn vision into something people can see',
    ],
    watchOutFor: [
      'Becoming impatient with the team when the finish line is in sight',
      'Prioritizing completion over quality in high-pressure moments',
      "Carrying the weight of the team's gaps without asking for help",
      'Allowing task focus to replace relational investment',
      "Burning out quietly — Executors rarely ask for support until it's too late",
    ],
    habits: [
      "Weekly review rhythms to track what's moving and what's stalled",
      'Intentional relationship investment outside of task-focused conversations',
      "Boundaries around what you'll carry — Executors absorb unfinished work by default",
      'Regular check-ins with a Shepherd to stay relationally healthy under pressure',
      'Celebrating completion — pausing before moving to the next task matters',
    ],
    strength: 'Healthy Systems',
    risk: 'Healthy Relationships',
    growth: 'Healthy Heart',
  },
  S: {
    name: 'The Shepherd',
    tagline: 'Holds the people.',
    pillar: 'Healthy Relationships',
    color: '#4A6B38',
    light: '#EEF5EA',
    mapPos: { x: -0.9, y: -0.75 },
    scripture: {
      verse:
        "God's indictment of shepherds who don't tend the flock is one of the sharpest passages in all of Scripture.",
      ref: 'Ezekiel 34:4',
    },
    thisIsYouIf:
      "You always know who's missing from the room. You carry people with you mentally long after the conversation ends. Your inbox is full of people who just needed someone to reach out. You're not just doing a job — you're being present. And for you, that presence is the work.",
    description:
      "You notice who's missing, who's hurting, who's about to quit. You create the safety that lets a team go deeper. Without you, the mission runs but the team doesn't last. You are why people stay — not just in the work, but in the room. In any organization, you are often the difference between a workplace and a community.",
    howYouLead: [
      'You lead by creating the safety that lets everyone else go further',
      "You notice before others notice — who's quieter, who's losing steam",
      "You follow up because you mean it, not because it's on a task list",
      'You create environments where people feel known, not just used',
      'You lead best in sustained relational contexts where trust builds over time',
    ],
    whereYouThrive: [
      'Small team leadership and people care',
      'Onboarding, follow-up, and member integration',
      'Support for people walking through hard seasons',
      'Any role where sustained presence with people is the primary call',
      'Creating belonging environments that turn newcomers into family',
    ],
    whatYouBring: [
      'The reason people stay — not just in the work, but in the room',
      'A culture of belonging that makes the mission worth the sacrifice',
      'The emotional intelligence the team needs to stay human in the work',
      'Safety — the thing that makes depth possible for everyone around you',
    ],
    watchOutFor: [
      'Resisting change to protect people from discomfort',
      'Enabling patterns that need to be addressed, not accommodated',
      'Pouring out consistently without refilling',
      'Avoiding hard conversations under the banner of grace',
      'Making loyalty to people a higher value than loyalty to truth',
    ],
    habits: [
      "Regular personal time with God to replenish what you're consistently giving away",
      "Honest relationships with people who will tell you when you're enabling vs. caring",
      'Learning to have hard conversations — kindness without clarity is not full love',
      "Setting boundaries on availability so you don't give from emptiness",
      'Journaling or reflection to process what you carry from others',
    ],
    strength: 'Healthy Relationships',
    risk: 'Healthy Systems',
    growth: 'Healthy Heart',
  },
  C: {
    name: 'The Connector',
    tagline: 'Expands the room.',
    pillar: 'Healthy Relationships',
    color: '#8B6535',
    light: '#F7F1E8',
    mapPos: { x: -0.9, y: 0.1 },
    scripture: {
      verse:
        'Andrew met Jesus and his first move was to get his brother. Every time he appears, he is bringing someone to Jesus.',
      ref: 'John 1:41',
    },
    thisIsYouIf:
      'You know everybody and everybody likes you. You can walk into a room of strangers and leave with five real conversations. Introductions come naturally — you\'re always thinking "these two people need to meet." The mission grows when you\'re in the room, and you make it look effortless.',
    description:
      "You know who needs to meet whom before anyone else does. You're the reason new people don't stay new for long. You expand the room without losing the warmth. You carry access — to people, to rooms, to networks — and you share it freely because you understand that the mission grows when more people are pulled in.",
    howYouLead: [
      "You lead by expanding who's in the conversation",
      "You bring people into the mission before they've decided they belong",
      "You read the room relationally — you know who's new, who's on the edge",
      'You create warmth without losing direction',
      'You lead best in environments that value growth, inclusion, and relational momentum',
    ],
    whereYouThrive: [
      'Guest services, welcome, and first impressions',
      'Community outreach and partnership efforts',
      'Network building and partnership development',
      'Building bridges between the organization and the community around it',
      'Environments where warmth and growth need to coexist',
    ],
    whatYouBring: [
      'The reason the table keeps getting bigger without losing its warmth',
      "New voices, new perspectives, and new energy the team didn't know it needed",
      "Access — to people, resources, and rooms others can't get into alone",
      'The ability to make someone feel expected before they even arrive',
    ],
    watchOutFor: [
      'Going wide without going deep — lots of relationships, little root',
      'Bringing people in faster than the team can actually receive them',
      'Mistaking a full room for a healthy community',
      'Using connection as a way to avoid the slower work of depth',
      'Making people feel welcomed without helping them feel placed',
    ],
    habits: [
      'Intentional depth with a small circle — not just breadth across many',
      'Regular reflection on which relationships are reciprocal vs. one-directional',
      'Partnering with a Shepherd to ensure people you bring in are cared for',
      'Slowing down to ask "what does this person actually need?"',
      'Protecting your sense of identity outside of who you know',
    ],
    strength: 'Healthy Relationships',
    risk: 'Healthy Heart',
    growth: 'Healthy Systems',
  },
  EQ: {
    name: 'The Equipper',
    tagline: 'Multiplies everyone around them.',
    pillar: 'All Three Pillars',
    color: '#2E5C7A',
    light: '#EBF2F7',
    mapPos: { x: -0.55, y: 0.75 },
    isEquipper: true,
    scripture: {
      verse: 'To equip the saints for works of service.',
      ref: 'Ephesians 4:12',
    },
    thisIsYouIf:
      "You get more excited about someone else's breakthrough than your own. You're always in someone's corner. You find yourself coaching people in hallway conversations that were supposed to take five minutes. You don't measure a great Sunday by what was preached — you measure it by who stepped up.",
    description:
      "You can't help but develop people. You're always identifying potential, creating reps, and raising the ceiling of the team. You are the long-term investment profile — you don't show up the loudest in the moment, but in five years, your fingerprints are on every leader in the room. You are the difference between an organization that needs you and a movement that outlasts you.",
    howYouLead: [
      'You lead by raising the ceiling of everyone around you',
      "You see potential in people before they see it in themselves — and you're patient enough to wait",
      'You create reps and feedback loops that develop people without making them dependent',
      'You measure success not by what you accomplish but by what others accomplish',
      'You lead best in environments that value discipleship and long-term development',
    ],
    whereYouThrive: [
      'Leadership development and training programs',
      'Mentorship, discipleship, and coaching roles',
      'Creating learning pathways and growth tracks',
      'Any environment where raising the next generation is the primary call',
      'Investing in someone over a sustained period of time',
    ],
    whatYouBring: [
      "A team that doesn't depend on one person",
      'The next generation of leaders, already in the room',
      'A culture where growth is expected and failure is safe',
      "The multiplying force that turns one leader's impact into a movement",
    ],
    watchOutFor: [
      'Over-developing and under-deploying — preparation as a way to avoid risk',
      'Creating dependency by always being the answer',
      "Developing people for your vision of them rather than God's",
      'Staying in the teaching seat too long — sometimes you have to get out of the way',
      'Measuring your worth by how much others need you',
    ],
    habits: [
      'Staying in your own development — Equippers can stop growing themselves',
      'Learning the difference between teaching and deploying — people need both',
      'Setting clear milestones so development has a direction, not just a rhythm',
      'Checking in with a Visionary regularly — develop people for the right destination',
      "Celebrating others' wins publicly — this is your gift and your worship",
    ],
    strength: 'All three pillars',
    risk: 'All three — in a unique way',
    growth: 'All three must stay actively healthy',
  },
  A: {
    name: 'The Artisan',
    tagline: 'Makes the mission felt.',
    pillar: 'Healthy Heart',
    color: '#6B3A6B',
    light: '#F5EBF5',
    mapPos: { x: 0.3, y: 0.45 },
    scripture: {
      verse:
        'Filled with the Spirit of God — with wisdom, with understanding, with knowledge and with all kinds of skills.',
      ref: 'Exodus 31:3',
    },
    thisIsYouIf:
      "You walk into a room and immediately sense how it could look, feel, and sound different. You experience design, storytelling, and environment as forms of meaningful work — not decoration. When the creative is right, something shifts in the room. You're not making things pretty. You're making the message accessible.",
    description:
      "You translate the mission into something people can experience — not just understand. You are the atmosphere architect. You understand that beauty is not optional — it is theological. That how something feels shapes what people believe about the God behind it. When you're operating at full strength, people don't just hear the message — they encounter it.",
    howYouLead: [
      'You lead by creating experiences that shift the atmosphere before a word is spoken',
      'You translate the mission into something people can feel, not just understand',
      'You carry vision for how things look, sound, and feel — and advocate for it',
      'You make the invisible tangible through craft, expression, and intentional design',
      'You lead best when trusted with creative ownership and a clear purpose to serve',
    ],
    whereYouThrive: [
      'Creative and arts-focused teams',
      'Communication, design, and media',
      'Environment design and experience creation',
      'Storytelling, presentation support, and content creation',
      'Any role where atmosphere and aesthetic directly serve the mission',
    ],
    whatYouBring: [
      'The reason the room feels different before anyone knows why',
      'An experience of the mission that words alone cannot reach',
      'The translation layer between truth and feeling',
      'Beauty — which is not decoration, but a form of theology',
    ],
    watchOutFor: [
      'Prioritizing the beautiful over the functional when both are needed',
      'Becoming precious about creative work in ways that slow the team down',
      'Taking criticism of your work as criticism of your worth',
      'Withdrawing into the creative process to avoid relational friction',
      'Confusing the anointing on your art with personal approval from God',
    ],
    habits: [
      'Regular spiritual input — beautiful work without anointing is just decoration',
      'Learning to receive feedback without taking it as a verdict on your worth',
      'Partnering with a Builder early — give your creativity a container',
      'Shipping on purpose — perfectionism can stall the mission',
      'Building relationships with the people your art is serving',
    ],
    strength: 'Healthy Heart',
    risk: 'Healthy Systems',
    growth: 'Healthy Relationships',
  },
};

// ─── UTILS ───────────────────────────────────────────────────────────────────

function calculateResults(answers) {
  const scores = { V: 0, B: 0, E: 0, S: 0, C: 0, EQ: 0, A: 0 };
  QUESTIONS.forEach((q) => {
    if (answers[q.id]) scores[q.profile] += answers[q.id];
  });
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  return {
    scores,
    sorted,
    primary: sorted[0][0],
    secondary: sorted[1][0],
    isDual: sorted[0][1] - sorted[1][1] <= 2,
  };
}

// ─── SUB-COMPONENTS ──────────────────────────────────────────────────────────

function WiringMap({ profileKey }) {
  const sz = 220,
    cx = 110,
    cy = 110,
    ax = 82;
  const toSvg = (x, y) => ({ sx: cx + x * ax, sy: cy - y * ax });
  const { sx, sy } = toSvg(
    PROFILES[profileKey].mapPos.x,
    PROFILES[profileKey].mapPos.y
  );
  return (
    <svg
      width={sz}
      height={sz}
      viewBox={`0 0 ${sz} ${sz}`}
      style={{ display: 'block' }}
    >
      <rect width={sz} height={sz} fill="#F7F4EF" rx="8" />
      <line
        x1={cx}
        y1={18}
        x2={cx}
        y2={sz - 18}
        stroke="#DDD8CE"
        strokeWidth="1"
      />
      <line
        x1={18}
        y1={cy}
        x2={sz - 18}
        y2={cy}
        stroke="#DDD8CE"
        strokeWidth="1"
      />
      <text
        x={cx}
        y={13}
        textAnchor="middle"
        fontSize="8"
        fill="#A09890"
        fontFamily="sans-serif"
        letterSpacing="1"
      >
        FUTURE
      </text>
      <text
        x={cx}
        y={sz - 4}
        textAnchor="middle"
        fontSize="8"
        fill="#A09890"
        fontFamily="sans-serif"
        letterSpacing="1"
      >
        PRESENT
      </text>
      <text
        x={6}
        y={cy + 3}
        textAnchor="middle"
        fontSize="8"
        fill="#A09890"
        fontFamily="sans-serif"
        letterSpacing="1"
      >
        P
      </text>
      <text
        x={sz - 6}
        y={cy + 3}
        textAnchor="middle"
        fontSize="8"
        fill="#A09890"
        fontFamily="sans-serif"
        letterSpacing="1"
      >
        S
      </text>
      {Object.entries(PROFILES).map(([key, p]) => {
        if (key === profileKey) return null;
        const { sx: ox, sy: oy } = toSvg(p.mapPos.x, p.mapPos.y);
        return (
          <g key={key}>
            <circle cx={ox} cy={oy} r={4} fill="#CCC7BE" />
            <text
              x={ox}
              y={oy + 13}
              textAnchor="middle"
              fontSize="6.5"
              fill="#B0A898"
              fontFamily="sans-serif"
            >
              {p.name.replace('The ', '')}
            </text>
          </g>
        );
      })}
      <circle
        cx={sx}
        cy={sy}
        r={16}
        fill={PROFILES[profileKey].color}
        opacity="0.12"
      />
      <circle
        cx={sx}
        cy={sy}
        r={10}
        fill={PROFILES[profileKey].color}
        opacity="0.25"
      />
      <circle cx={sx} cy={sy} r={6} fill={PROFILES[profileKey].color} />
      <text
        x={sx}
        y={sy + 20}
        textAnchor="middle"
        fontSize="7.5"
        fill={PROFILES[profileKey].color}
        fontFamily="sans-serif"
        fontWeight="bold"
      >
        {PROFILES[profileKey].name.replace('The ', '')}
      </text>
    </svg>
  );
}

function Accordion({ title, children, color }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: '1px solid #EDE8E0' }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '15px 0',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
        }}
      >
        <span
          style={{
            fontSize: '11px',
            fontFamily: "'Inter', sans-serif",
            fontWeight: '700',
            letterSpacing: '1.8px',
            color,
            textTransform: 'uppercase',
          }}
        >
          {title}
        </span>
        <span
          style={{ fontSize: '20px', color, lineHeight: 1, fontWeight: '300' }}
        >
          {open ? '−' : '+'}
        </span>
      </button>
      {open && <div style={{ paddingBottom: '18px' }}>{children}</div>}
    </div>
  );
}

function BulletList({ items, color }) {
  return (
    <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
      {items.map((item, i) => (
        <li
          key={i}
          style={{
            display: 'flex',
            gap: '10px',
            marginBottom: '10px',
            alignItems: 'flex-start',
          }}
        >
          <span
            style={{
              color,
              flexShrink: 0,
              lineHeight: '22px',
              fontSize: '14px',
            }}
          >
            —
          </span>
          <span
            style={{
              fontSize: '14px',
              lineHeight: '22px',
              color: '#3A3530',
              fontFamily: "'Inter', sans-serif",
              fontWeight: '300',
            }}
          >
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

// ─── PDF DOWNLOAD ────────────────────────────────────────────────────────────

function downloadPDF(profileKey, name, secondaryKey) {
  const p = PROFILES[profileKey];
  const s = PROFILES[secondaryKey];
  const rows = (items) =>
    items
      .map(
        (i) =>
          `<li style="display:flex;gap:10px;margin-bottom:9px;"><span style="color:${p.color};flex-shrink:0;">—</span><span style="font-size:13px;line-height:21px;color:#3A3530;font-weight:300;">${i}</span></li>`
      )
      .join('');
  const strengthBlock = p.isEquipper
    ? `<div style="padding:12px;background:#EEF5EA;border-radius:6px;margin-bottom:10px;"><strong style="color:#3B6B28;font-size:13px;">You sit at the intersection of all three pillars.</strong></div>
       <p style="font-size:13px;line-height:1.7;color:#4A4540;margin-bottom:7px;font-weight:300;">If your Healthy Heart is off, you develop people for the wrong reasons.</p>
       <p style="font-size:13px;line-height:1.7;color:#4A4540;margin-bottom:7px;font-weight:300;">If your Healthy Relationships are shallow, your mentorship becomes transactional.</p>
       <p style="font-size:13px;line-height:1.7;color:#4A4540;font-weight:300;">If your Healthy Systems are weak, you raise people up with nowhere to place them.</p>`
    : `<div style="padding:11px 14px;background:#EEF5EA;border-radius:6px;margin-bottom:7px;"><span style="font-size:11px;color:#9A9288;display:block;margin-bottom:2px;">You tend to keep</span><strong style="color:#3B6B28;font-size:14px;">${p.strength}</strong></div>
       <div style="padding:11px 14px;background:#FFF7EC;border-radius:6px;margin-bottom:7px;"><span style="font-size:11px;color:#9A9288;display:block;margin-bottom:2px;">You risk neglecting</span><strong style="color:#B87C2A;font-size:14px;">${p.risk}</strong></div>
       <div style="padding:11px 14px;background:${p.light};border-radius:6px;"><span style="font-size:11px;color:#9A9288;display:block;margin-bottom:2px;">Be intentional about</span><strong style="color:${p.color};font-size:14px;">${p.growth} — your growth edge</strong></div>`;
  const section = (label, content) =>
    `<div style="margin-bottom:28px;"><p style="font-size:10px;letter-spacing:2px;color:${p.color};font-weight:700;text-transform:uppercase;margin-bottom:12px;">${label}</p>${content}</div>`;
  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Design Code${
    name ? ' — ' + name : ''
  }</title>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@300;400;500;700&display=swap" rel="stylesheet">
<style>*{margin:0;padding:0;box-sizing:border-box;}body{font-family:'Inter',sans-serif;background:white;color:#1A1A1A;}@media print{*{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important;}}</style>
</head><body>
<div style="background:${p.color};padding:48px 40px 40px;color:white;">
  ${
    name
      ? `<p style="font-size:10px;letter-spacing:2px;opacity:.65;text-transform:uppercase;margin-bottom:12px;font-weight:700;">${name.toUpperCase()}, YOU ARE</p>`
      : ''
  }
  <h1 style="font-family:'Space Grotesk',sans-serif;font-size:48px;font-weight:400;line-height:1;margin-bottom:10px;">${
    p.name
  }</h1>
  <p style="font-family:'Inter',sans-serif;font-size:19px;font-style:italic;opacity:.85;margin-bottom:20px;font-weight:300;">${
    p.tagline
  }</p>
  <span style="display:inline-block;padding:5px 16px;background:rgba(255,255,255,.2);border-radius:20px;font-size:10px;letter-spacing:2px;text-transform:uppercase;font-weight:700;">${
    p.pillar
  }</span>
</div>
<div style="padding:40px;">
  ${section(
    'This Is You If',
    `<div style="background:${p.light};padding:22px;border-radius:8px;"><p style="font-family:'Inter',sans-serif;font-size:16px;line-height:1.7;color:#2A2520;">${p.thisIsYouIf}</p></div>`
  )}
  ${section(
    'About You',
    `<p style="font-size:15px;line-height:1.85;color:#4A4540;font-weight:300;">${p.description}</p>`
  )}
  ${section('Your Strength & Risk', strengthBlock)}
  ${section(
    'How You Lead',
    `<ul style="list-style:none;">${rows(p.howYouLead)}</ul>`
  )}
  ${section(
    'Where You Thrive',
    `<ul style="list-style:none;">${rows(p.whereYouThrive)}</ul>`
  )}
  ${section(
    'What You Bring',
    `<ul style="list-style:none;">${rows(p.whatYouBring)}</ul>`
  )}
  ${section(
    'Watch Out For',
    `<ul style="list-style:none;">${rows(p.watchOutFor)}</ul>`
  )}
  ${section(
    'Habits That Help',
    `<ul style="list-style:none;">${rows(p.habits)}</ul>`
  )}
  <div style="border-left:4px solid ${
    p.color
  };padding-left:20px;margin-bottom:36px;">
    <p style="font-family:'Inter',sans-serif;font-size:18px;font-style:italic;color:#2A2520;line-height:1.65;margin-bottom:8px;font-weight:300;">"${
      p.scripture.verse
    }"</p>
    <p style="font-size:11px;letter-spacing:1.5px;color:${
      p.color
    };font-weight:700;text-transform:uppercase;">${p.scripture.ref}</p>
  </div>
  <div style="background:#F7F4EF;border-radius:8px;padding:18px 22px;">
    <p style="font-size:10px;letter-spacing:2px;color:#A09890;font-weight:700;text-transform:uppercase;margin-bottom:8px;">Secondary Profile</p>
    <p style="font-family:'Space Grotesk',sans-serif;font-size:17px;color:#1A1A1A;margin-bottom:4px;font-weight:500;">${
      s.name
    }</p>
    <p style="font-size:13px;color:#7A7268;line-height:1.6;font-weight:300;">${
      s.tagline
    }</p>
  </div>
</div>
<div style="text-align:center;padding:24px 40px;border-top:1px solid #E8E2D8;font-size:11px;color:#C0B8B0;letter-spacing:1px;">Healthy Heart · Healthy Relationships · Healthy Systems</div>
<script>window.onload=()=>{setTimeout(()=>window.print(),400);}</script>
</body></html>`;
  const win = window.open('', '_blank');
  if (win) {
    win.document.write(html);
    win.document.close();
  }
}

// ─── TEAM MAP ────────────────────────────────────────────────────────────────

function TeamWiringMap({ activeKey }) {
  const sz = 240,
    cx = 120,
    cy = 120,
    ax = 90;
  const toSvg = (x, y) => ({ sx: cx + x * ax, sy: cy - y * ax });
  return (
    <svg
      width={sz}
      height={sz}
      viewBox={`0 0 ${sz} ${sz}`}
      style={{ display: 'block' }}
    >
      <rect width={sz} height={sz} fill="#F7F4EF" rx="8" />
      <line
        x1={cx}
        y1={16}
        x2={cx}
        y2={sz - 16}
        stroke="#DDD8CE"
        strokeWidth="1"
      />
      <line
        x1={16}
        y1={cy}
        x2={sz - 16}
        y2={cy}
        stroke="#DDD8CE"
        strokeWidth="1"
      />
      <text
        x={cx}
        y={12}
        textAnchor="middle"
        fontSize="8"
        fill="#A09890"
        fontFamily="sans-serif"
        letterSpacing="1"
      >
        FUTURE
      </text>
      <text
        x={cx}
        y={sz - 4}
        textAnchor="middle"
        fontSize="8"
        fill="#A09890"
        fontFamily="sans-serif"
        letterSpacing="1"
      >
        PRESENT
      </text>
      <text
        x={9}
        y={cy + 3}
        textAnchor="middle"
        fontSize="8"
        fill="#A09890"
        fontFamily="sans-serif"
      >
        P
      </text>
      <text
        x={sz - 9}
        y={cy + 3}
        textAnchor="middle"
        fontSize="8"
        fill="#A09890"
        fontFamily="sans-serif"
      >
        S
      </text>
      {Object.entries(PROFILES).map(([key, profile]) => {
        const { sx, sy } = toSvg(profile.mapPos.x, profile.mapPos.y);
        const on = key === activeKey;
        return (
          <g key={key}>
            {on && (
              <circle
                cx={sx}
                cy={sy}
                r={18}
                fill={profile.color}
                opacity="0.12"
              />
            )}
            {on && (
              <circle
                cx={sx}
                cy={sy}
                r={11}
                fill={profile.color}
                opacity="0.22"
              />
            )}
            <circle
              cx={sx}
              cy={sy}
              r={on ? 7 : 5}
              fill={profile.color}
              opacity={on ? 1 : 0.45}
            />
            <text
              x={sx}
              y={sy + (on ? 22 : 17)}
              textAnchor="middle"
              fontSize={on ? '8' : '7'}
              fill={on ? profile.color : '#B0A898'}
              fontFamily="sans-serif"
              fontWeight={on ? 'bold' : 'normal'}
            >
              {profile.name.replace('The ', '')}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─── TEAM OVERVIEW SCREEN ────────────────────────────────────────────────────

function TeamOverviewScreen({ results, onBack }) {
  const [expandedKey, setExpandedKey] = useState(null);
  const primaryKey = results?.primary;
  const toggle = (key) => setExpandedKey((prev) => (prev === key ? null : key));

  const PILLAR_GROUPS = [
    {
      pillar: 'Healthy Heart',
      keys: ['V', 'A'],
      desc: 'Driven by inner conviction, vision, and creative expression.',
    },
    {
      pillar: 'Healthy Relationships',
      keys: ['S', 'C'],
      desc: 'Energized by people — caring for them and connecting them.',
    },
    {
      pillar: 'Healthy Systems',
      keys: ['B', 'E'],
      desc: 'Grounded in structure, process, and follow-through.',
    },
    {
      pillar: 'All Three Pillars',
      keys: ['EQ'],
      desc: 'Lives at the intersection — multiplying everyone around them.',
    },
  ];

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#F7F4EF',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: '#1A1A1A',
          padding: '52px 24px 44px',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: '520px', margin: '0 auto' }}>
          <div
            style={{
              display: 'flex',
              gap: '5px',
              justifyContent: 'center',
              marginBottom: '16px',
            }}
          >
            {['V', 'B', 'E', 'S', 'C', 'EQ', 'A'].map((k, i) => (
              <div
                key={k}
                style={{
                  width: '7px',
                  borderRadius: '3px',
                  background: PROFILES[k].color,
                  height: [22, 16, 28, 20, 18, 24, 14][i] + 'px',
                  opacity: 0.9,
                }}
              />
            ))}
          </div>
          <p
            style={{
              fontSize: '10px',
              letterSpacing: '3px',
              color: 'rgba(255,255,255,.45)',
              textTransform: 'uppercase',
              margin: '0 0 14px',
              fontWeight: '700',
            }}
          >
            Better Together
          </p>
          <h1
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '46px',
              fontWeight: '400',
              color: '#FFFFFF',
              margin: '0 0 12px',
              lineHeight: 1.05,
            }}
          >
            The Complete Team
          </h1>
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '19px',
              fontStyle: 'italic',
              color: 'rgba(255,255,255,.6)',
              margin: 0,
              fontWeight: '300',
            }}
          >
            Every profile covers a gap the others create.
          </p>
        </div>
      </div>

      <div
        style={{
          maxWidth: '520px',
          margin: '0 auto',
          padding: '0 20px 72px',
          boxSizing: 'border-box',
        }}
      >
        <button
          onClick={onBack}
          style={{
            background: 'none',
            border: 'none',
            color: '#A09890',
            fontFamily: "'Inter', sans-serif",
            fontSize: '13px',
            cursor: 'pointer',
            padding: '20px 0 4px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          ← Back to My Results
        </button>

        {/* Why Every Profile Matters */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '8px',
            padding: '24px',
            margin: '16px 0 16px',
            border: '1px solid #EDE8E0',
          }}
        >
          <p
            style={{
              fontSize: '10px',
              letterSpacing: '2px',
              color: '#A4283A',
              fontWeight: '700',
              textTransform: 'uppercase',
              margin: '0 0 14px',
            }}
          >
            Why Every Profile Matters
          </p>
          <p
            style={{
              fontSize: '15px',
              lineHeight: 1.85,
              color: '#4A4540',
              margin: '0 0 14px',
              fontWeight: '300',
            }}
          >
            Most organizations don't struggle because they have the wrong
            people. They struggle because the right people are in the wrong
            roles — or because certain profiles are missing and no one knows it.
          </p>
          <p
            style={{
              fontSize: '15px',
              lineHeight: 1.85,
              color: '#4A4540',
              margin: '0 0 14px',
              fontWeight: '300',
            }}
          >
            These seven profiles aren't personality types. They're{' '}
            <em>functions</em> — roles a healthy team must have covered to build
            something that lasts. A team strong in vision but weak in execution
            will dream and stall. Strong in care but weak in structure will love
            people and exhaust itself. Strong in systems but missing connection
            will build things nobody uses.
          </p>
          <p
            style={{
              fontSize: '15px',
              lineHeight: 1.85,
              color: '#4A4540',
              margin: 0,
              fontWeight: '300',
            }}
          >
            The goal isn't for everyone to be well-rounded. It's for the{' '}
            <em>team</em> to be well-rounded together — each person thriving in
            their lane, covered by others in theirs.
          </p>
        </div>

        {/* Pillar Groups */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '8px',
            padding: '24px',
            marginBottom: '16px',
            border: '1px solid #EDE8E0',
          }}
        >
          <p
            style={{
              fontSize: '10px',
              letterSpacing: '2px',
              color: '#A09890',
              fontWeight: '700',
              textTransform: 'uppercase',
              margin: '0 0 18px',
            }}
          >
            Profiles by Pillar
          </p>
          {PILLAR_GROUPS.map(({ pillar, keys, desc }) => (
            <div
              key={pillar}
              style={{
                display: 'flex',
                gap: '14px',
                alignItems: 'flex-start',
                marginBottom: '18px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  gap: '3px',
                  flexShrink: 0,
                  paddingTop: '3px',
                }}
              >
                {keys.map((k) => (
                  <div
                    key={k}
                    style={{
                      width: '7px',
                      height: '32px',
                      background: PROFILES[k].color,
                      borderRadius: '2px',
                    }}
                  />
                ))}
              </div>
              <div>
                <p
                  style={{
                    fontSize: '13px',
                    fontWeight: '700',
                    color: '#1A1A1A',
                    margin: '0 0 2px',
                  }}
                >
                  {pillar}
                </p>
                <p
                  style={{
                    fontSize: '13px',
                    color: '#7A7268',
                    margin: '0 0 3px',
                    fontWeight: '300',
                    lineHeight: 1.5,
                  }}
                >
                  {desc}
                </p>
                <p
                  style={{
                    fontSize: '11px',
                    color: '#A09890',
                    margin: 0,
                    letterSpacing: '0.5px',
                  }}
                >
                  {keys.map((k) => PROFILES[k].name).join(' · ')}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Team Wiring Map */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '8px',
            padding: '24px',
            marginBottom: '20px',
            border: '1px solid #EDE8E0',
          }}
        >
          <p
            style={{
              fontSize: '10px',
              letterSpacing: '2px',
              color: '#A09890',
              fontWeight: '700',
              textTransform: 'uppercase',
              margin: '0 0 6px',
            }}
          >
            Team Wiring Map
          </p>
          <p
            style={{
              fontSize: '12px',
              color: '#A09890',
              margin: '0 0 16px',
              fontWeight: '300',
            }}
          >
            P = People · S = Systems · Expand a profile below to highlight their
            position
          </p>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <TeamWiringMap activeKey={expandedKey || primaryKey} />
          </div>
        </div>

        {/* 7 Profile Cards */}
        <p
          style={{
            fontSize: '10px',
            letterSpacing: '2px',
            color: '#A09890',
            fontWeight: '700',
            textTransform: 'uppercase',
            margin: '0 0 12px',
          }}
        >
          Tap Any Profile to Explore
        </p>

        {Object.entries(PROFILES).map(([key, profile]) => {
          const isExpanded = expandedKey === key;
          const isUser = key === primaryKey;
          return (
            <div
              key={key}
              style={{
                background: '#FFFFFF',
                borderRadius: '8px',
                marginBottom: '10px',
                border: `1.5px solid ${isExpanded ? profile.color : '#EDE8E0'}`,
                overflow: 'hidden',
                transition: 'border-color 0.2s',
              }}
            >
              <button
                onClick={() => toggle(key)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '18px 20px',
                  background: isExpanded ? profile.light : 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <div
                  style={{
                    width: '5px',
                    height: '46px',
                    background: profile.color,
                    borderRadius: '3px',
                    flexShrink: 0,
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      marginBottom: '3px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '16px',
                        fontFamily: "'Space Grotesk', sans-serif",
                        color: '#1A1A1A',
                        fontWeight: '500',
                      }}
                    >
                      {profile.name}
                    </span>
                    {isUser && (
                      <span
                        style={{
                          fontSize: '9px',
                          letterSpacing: '1px',
                          background: profile.color,
                          color: 'white',
                          padding: '2px 8px',
                          borderRadius: '10px',
                          fontWeight: '700',
                          textTransform: 'uppercase',
                        }}
                      >
                        You
                      </span>
                    )}
                  </div>
                  <span
                    style={{
                      fontSize: '13px',
                      color: '#7A7268',
                      fontStyle: 'italic',
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    {profile.tagline}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: '20px',
                    color: profile.color,
                    fontWeight: '300',
                    flexShrink: 0,
                    lineHeight: 1,
                  }}
                >
                  {isExpanded ? '−' : '+'}
                </span>
              </button>

              {isExpanded && (
                <div style={{ padding: '0 20px 24px' }}>
                  <p
                    style={{
                      fontSize: '14px',
                      lineHeight: 1.85,
                      color: '#4A4540',
                      margin: '0 0 20px',
                      fontWeight: '300',
                    }}
                  >
                    {profile.description}
                  </p>

                  <div
                    style={{
                      background: '#F7F4EF',
                      borderRadius: '6px',
                      padding: '14px 16px',
                      marginBottom: '16px',
                    }}
                  >
                    <p
                      style={{
                        fontSize: '10px',
                        letterSpacing: '1.5px',
                        color: profile.color,
                        fontWeight: '700',
                        textTransform: 'uppercase',
                        margin: '0 0 10px',
                      }}
                    >
                      Strength & Risk
                    </p>
                    {profile.isEquipper ? (
                      <p
                        style={{
                          fontSize: '13px',
                          color: '#4A4540',
                          fontWeight: '300',
                          lineHeight: 1.65,
                        }}
                      >
                        Sits at the intersection of all three pillars — the most
                        powerful and most demanding profile on the team.
                      </p>
                    ) : (
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '5px',
                        }}
                      >
                        <p
                          style={{
                            fontSize: '13px',
                            color: '#3B6B28',
                            margin: 0,
                            fontWeight: '300',
                          }}
                        >
                          <strong style={{ fontWeight: '700' }}>
                            Keeps strong:
                          </strong>{' '}
                          {profile.strength}
                        </p>
                        <p
                          style={{
                            fontSize: '13px',
                            color: '#B87C2A',
                            margin: 0,
                            fontWeight: '300',
                          }}
                        >
                          <strong style={{ fontWeight: '700' }}>
                            Risks neglecting:
                          </strong>{' '}
                          {profile.risk}
                        </p>
                        <p
                          style={{
                            fontSize: '13px',
                            color: profile.color,
                            margin: 0,
                            fontWeight: '300',
                          }}
                        >
                          <strong style={{ fontWeight: '700' }}>
                            Growth edge:
                          </strong>{' '}
                          {profile.growth}
                        </p>
                      </div>
                    )}
                  </div>

                  <div style={{ borderBottom: '1px solid #EDE8E0' }}>
                    <Accordion title="How They Lead" color={profile.color}>
                      <BulletList
                        items={profile.howYouLead}
                        color={profile.color}
                      />
                    </Accordion>
                    <Accordion title="Where They Thrive" color={profile.color}>
                      <BulletList
                        items={profile.whereYouThrive}
                        color={profile.color}
                      />
                    </Accordion>
                    <Accordion title="What They Bring" color={profile.color}>
                      <BulletList
                        items={profile.whatYouBring}
                        color={profile.color}
                      />
                    </Accordion>
                    <Accordion title="Watch Out For" color={profile.color}>
                      <BulletList
                        items={profile.watchOutFor}
                        color={profile.color}
                      />
                    </Accordion>
                  </div>

                  <div
                    style={{
                      borderLeft: `3px solid ${profile.color}`,
                      paddingLeft: '16px',
                      marginTop: '20px',
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: '17px',
                        fontStyle: 'italic',
                        color: '#2A2520',
                        lineHeight: 1.6,
                        margin: '0 0 6px',
                        fontWeight: '300',
                      }}
                    >
                      "{profile.scripture.verse}"
                    </p>
                    <p
                      style={{
                        fontSize: '10px',
                        color: profile.color,
                        fontWeight: '700',
                        letterSpacing: '1.5px',
                        textTransform: 'uppercase',
                        margin: 0,
                      }}
                    >
                      {profile.scripture.ref}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        <button
          onClick={onBack}
          style={{
            width: '100%',
            padding: '15px',
            background: 'none',
            border: '1.5px solid #3A3530',
            borderRadius: '4px',
            color: '#3A3530',
            fontFamily: "'Inter', sans-serif",
            fontSize: '11px',
            letterSpacing: '2.5px',
            fontWeight: '700',
            textTransform: 'uppercase',
            cursor: 'pointer',
            marginTop: '12px',
          }}
        >
          ← Back to My Results
        </button>
        <p
          style={{
            textAlign: 'center',
            fontSize: '11px',
            color: '#C0B8B0',
            margin: '20px 0 0',
            fontWeight: '300',
          }}
        >
          Healthy Heart · Healthy Relationships · Healthy Systems
        </p>
      </div>
    </div>
  );
}

// ─── SCREENS ─────────────────────────────────────────────────────────────────

function WelcomeScreen({ name, setName, onStart }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#F7F4EF',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '32px 24px',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ maxWidth: '440px', width: '100%', textAlign: 'center' }}>
        <div
          style={{
            display: 'flex',
            gap: '5px',
            justifyContent: 'center',
            marginBottom: '20px',
          }}
        >
          {['V', 'B', 'E', 'S', 'C', 'EQ', 'A'].map((k, i) => (
            <div
              key={k}
              style={{
                width: '7px',
                borderRadius: '3px',
                background: PROFILES[k].color,
                height: [22, 16, 28, 20, 18, 24, 14][i] + 'px',
                opacity: 0.85,
              }}
            />
          ))}
        </div>

        <h1
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '52px',
            fontWeight: '500',
            color: '#1A1A1A',
            lineHeight: 1,
            margin: '0 0 6px',
            letterSpacing: '-0.5px',
          }}
        >
          Design Code
        </h1>
        <p
          style={{
            fontSize: '10px',
            letterSpacing: '3px',
            color: '#A09890',
            fontFamily: "'Inter', sans-serif",
            fontWeight: '700',
            textTransform: 'uppercase',
            margin: '0 0 28px',
          }}
        >
          by Catalyst Leadership Co.
        </p>

        <div
          style={{
            width: '40px',
            height: '2px',
            background: '#A4283A',
            margin: '0 auto 28px',
          }}
        />

        <h2
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '26px',
            fontWeight: '700',
            color: '#2A2520',
            lineHeight: 1.3,
            margin: '0 0 20px',
          }}
        >
          Discover how you're
          <br />
          <span style={{ color: '#A4283A' }}>designed to build.</span>
        </h2>

        <p
          style={{
            fontSize: '14px',
            color: '#6B6560',
            lineHeight: 1.85,
            fontFamily: "'Inter', sans-serif",
            fontWeight: '300',
            margin: '0 0 40px',
          }}
        >
          Most organizations don't have a people problem — they have a placement
          problem. The right people are already in the room. They're just not in
          the right role. Design Code helps individuals discover how they're
          uniquely wired to contribute, and helps teams identify exactly where
          each person will thrive.
        </p>

        <div style={{ marginBottom: '20px', textAlign: 'left' }}>
          <label
            style={{
              fontSize: '10px',
              letterSpacing: '2px',
              fontFamily: "'Inter', sans-serif",
              fontWeight: '700',
              color: '#A09890',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '8px',
            }}
          >
            Your Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            style={{
              width: '100%',
              padding: '14px 16px',
              fontSize: '16px',
              fontFamily: "'Inter', sans-serif",
              border: '1.5px solid #DDD8CE',
              borderRadius: '4px',
              background: '#FFFFFF',
              color: '#1A1A1A',
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
        </div>

        <button
          onClick={onStart}
          style={{
            width: '100%',
            padding: '16px',
            background: '#A4283A',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '4px',
            fontSize: '12px',
            letterSpacing: '2.5px',
            fontFamily: "'Inter', sans-serif",
            fontWeight: '700',
            textTransform: 'uppercase',
            cursor: 'pointer',
            marginBottom: '18px',
          }}
        >
          Begin Assessment
        </button>
        <p
          style={{
            fontSize: '12px',
            color: '#C0B8B0',
            fontFamily: "'Inter', sans-serif",
          }}
        >
          42 statements · ~12 minutes · No right or wrong answers
        </p>

        <div
          style={{
            marginTop: '40px',
            paddingTop: '24px',
            borderTop: '1px solid #E8E2D8',
            textAlign: 'center',
          }}
        >
          <p
            style={{
              fontSize: '10px',
              letterSpacing: '2.5px',
              color: '#C0B8B0',
              fontFamily: "'Inter', sans-serif",
              fontWeight: '700',
              textTransform: 'uppercase',
              margin: 0,
            }}
          >
            A Product of
          </p>
          <a
            href="/"
            style={{
              fontSize: '13px',
              letterSpacing: '1px',
              color: '#A4283A',
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: '700',
              margin: '4px 0 0',
              display: 'inline-block',
              textDecoration: 'none',
            }}
          >
            Catalyst Leadership Co.
          </a>
        </div>
      </div>
    </div>
  );
}

const QUESTIONS_PER_PAGE = 7;
const TOTAL_PAGES = Math.ceil(QUESTIONS.length / QUESTIONS_PER_PAGE);

function QuestionRow({ question, value, onSelect, isLast }) {
  return (
    <div
      style={{
        paddingBottom: '24px',
        marginBottom: '24px',
        borderBottom: isLast ? 'none' : '1px solid #EDE8E0',
      }}
    >
      <p
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: '18px',
          fontWeight: '400',
          color: '#1A1A1A',
          lineHeight: 1.65,
          margin: '0 0 14px',
        }}
      >
        {question.text}
      </p>
      <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
        {[1, 2, 3, 4, 5].map((score) => (
          <button
            key={score}
            onClick={() => onSelect(score)}
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              border:
                value === score
                  ? 'none'
                  : score === 3
                  ? '1.5px dashed #C8C2BA'
                  : '1.5px solid #D4CFC8',
              background:
                value === score
                  ? score === 3
                    ? '#8A8480'
                    : '#A4283A'
                  : '#FFFFFF',
              color:
                value === score
                  ? '#FFFFFF'
                  : score === 3
                  ? '#A09890'
                  : '#8A8480',
              fontSize: '15px',
              fontFamily: "'Space Grotesk', sans-serif",
              cursor: 'pointer',
              transition: 'all 0.15s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: value === score ? 'scale(1.1)' : 'scale(1)',
              flexShrink: 0,
            }}
          >
            {score}
          </button>
        ))}
      </div>
    </div>
  );
}

function AssessmentScreen({
  questions,
  currentPage,
  answers,
  onAnswer,
  onPageComplete,
  onPrev,
}) {
  const start = currentPage * QUESTIONS_PER_PAGE;
  const pageQuestions = questions.slice(start, start + QUESTIONS_PER_PAGE);
  const answeredCount = pageQuestions.filter((q) => answers[q.id]).length;
  const allAnswered = answeredCount === pageQuestions.length;
  const isLastPage = currentPage === TOTAL_PAGES - 1;

  return (
    <div style={{ minHeight: '100vh', background: '#F7F4EF' }}>
      {/* Top bar */}
      <div
        style={{
          background: '#FFFFFF',
          borderBottom: '1px solid #EDE8E0',
          padding: '14px 24px',
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}
      >
        <div
          style={{
            maxWidth: '520px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <p
            style={{
              fontSize: '11px',
              letterSpacing: '2px',
              color: '#A09890',
              fontFamily: "'Inter', sans-serif",
              fontWeight: '700',
              textTransform: 'uppercase',
              margin: 0,
            }}
          >
            Design Code
          </p>
          <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
            {Array.from({ length: TOTAL_PAGES }).map((_, i) => (
              <div
                key={i}
                style={{
                  height: '6px',
                  borderRadius: '3px',
                  width: i === currentPage ? '24px' : '6px',
                  background:
                    i < currentPage
                      ? '#A4283A'
                      : i === currentPage
                      ? '#A4283A'
                      : '#E0D9CE',
                  opacity: i < currentPage ? 0.45 : 1,
                  transition: 'all 0.3s ease',
                }}
              />
            ))}
          </div>
          <p
            style={{
              fontSize: '11px',
              color: '#C0B8B0',
              fontFamily: "'Inter', sans-serif",
              margin: 0,
              fontWeight: '400',
            }}
          >
            Part {currentPage + 1}/{TOTAL_PAGES}
          </p>
        </div>
        {/* Progress bar */}
        <div
          style={{
            maxWidth: '520px',
            margin: '10px auto 0',
            height: '2px',
            background: '#EDE8E0',
            borderRadius: '1px',
          }}
        >
          <div
            style={{
              height: '100%',
              background: '#A4283A',
              borderRadius: '1px',
              width: `${
                ((currentPage * QUESTIONS_PER_PAGE + answeredCount) /
                  questions.length) *
                100
              }%`,
              transition: 'width 0.3s ease',
            }}
          />
        </div>
      </div>

      {/* Part label */}
      <div
        style={{
          maxWidth: '520px',
          margin: '0 auto',
          padding: '28px 24px 8px',
          boxSizing: 'border-box',
        }}
      >
        <p
          style={{
            fontSize: '11px',
            letterSpacing: '2px',
            color: '#A4283A',
            fontFamily: "'Inter', sans-serif",
            fontWeight: '700',
            textTransform: 'uppercase',
            margin: '0 0 4px',
          }}
        >
          Part {currentPage + 1} of {TOTAL_PAGES}
        </p>
        <p
          style={{
            fontSize: '13px',
            color: '#A09890',
            fontFamily: "'Inter', sans-serif",
            fontWeight: '300',
            margin: '0 0 14px',
          }}
        >
          Rate each statement honestly — your first instinct is usually right.
        </p>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: '#FFFFFF',
            border: '1px solid #EDE8E0',
            borderRadius: '6px',
            padding: '10px 14px',
          }}
        >
          <span
            style={{
              fontSize: '11px',
              color: '#A09890',
              fontFamily: "'Inter', sans-serif",
            }}
          >
            1 — Not like me
          </span>
          <span
            style={{
              fontSize: '11px',
              color: '#B0A898',
              fontFamily: "'Inter', sans-serif",
            }}
          >
            3 — Neutral
          </span>
          <span
            style={{
              fontSize: '11px',
              color: '#A09890',
              fontFamily: "'Inter', sans-serif",
            }}
          >
            5 — Very much like me
          </span>
        </div>
      </div>

      {/* Questions */}
      <div
        style={{
          maxWidth: '520px',
          margin: '0 auto',
          padding: '20px 24px 0',
          boxSizing: 'border-box',
        }}
      >
        {pageQuestions.map((q, idx) => (
          <QuestionRow
            key={q.id}
            question={q}
            value={answers[q.id] || null}
            onSelect={(score) => onAnswer(q.id, score)}
            isLast={idx === pageQuestions.length - 1}
          />
        ))}
      </div>

      {/* Navigation */}
      <div
        style={{
          maxWidth: '520px',
          margin: '0 auto',
          padding: '16px 24px 48px',
          boxSizing: 'border-box',
          display: 'flex',
          gap: '10px',
        }}
      >
        {currentPage > 0 && (
          <button
            onClick={onPrev}
            style={{
              padding: '14px 20px',
              background: 'none',
              border: '1.5px solid #DDD8CE',
              borderRadius: '4px',
              color: '#A09890',
              fontFamily: "'Inter', sans-serif",
              fontSize: '11px',
              letterSpacing: '1.5px',
              fontWeight: '700',
              textTransform: 'uppercase',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            ← Back
          </button>
        )}
        <button
          onClick={() => allAnswered && onPageComplete()}
          style={{
            flex: 1,
            padding: '14px',
            border: 'none',
            borderRadius: '4px',
            background: allAnswered ? '#A4283A' : '#E8E4DC',
            color: allAnswered ? '#FFFFFF' : '#B8B0A6',
            fontFamily: "'Inter', sans-serif",
            fontSize: '11px',
            letterSpacing: '2px',
            fontWeight: '700',
            textTransform: 'uppercase',
            cursor: allAnswered ? 'pointer' : 'default',
            transition: 'all 0.2s',
          }}
        >
          {isLastPage ? 'See My Results →' : `Next Part →`}
          {!allAnswered && ` (${pageQuestions.length - answeredCount} left)`}
        </button>
      </div>
    </div>
  );
}

function LoadingScreen({ name }) {
  const [dots, setDots] = useState(1);
  useEffect(() => {
    const t = setInterval(() => setDots((d) => (d < 3 ? d + 1 : 1)), 500);
    return () => clearInterval(t);
  }, []);
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#F7F4EF',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '24px',
      }}
    >
      <style>{`@keyframes bob { 0%,100%{transform:translateY(0);opacity:.7} 50%{transform:translateY(-6px);opacity:1} }`}</style>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '32px' }}>
        {['V', 'B', 'E', 'S', 'C', 'EQ', 'A'].map((k, i) => (
          <div
            key={k}
            style={{
              width: '9px',
              height: '9px',
              borderRadius: '50%',
              background: PROFILES[k].color,
              animation: `bob 1.4s ease-in-out ${i * 0.12}s infinite`,
            }}
          />
        ))}
      </div>
      <p
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: '26px',
          color: '#3A3530',
          fontWeight: '300',
          fontStyle: 'italic',
          textAlign: 'center',
        }}
      >
        {name
          ? `Discovering your wiring${'.'.repeat(dots)}`
          : `Calculating your profile${'.'.repeat(dots)}`}
      </p>
    </div>
  );
}

// ─── LEAD CAPTURE ────────────────────────────────────────────────────────────

function LeadCapture({ profileName, accentColor, accentLight }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus('submitting');
    try {
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          'form-name': 'lead-capture',
          email,
          profile: profileName,
        }).toString(),
      });
      setStatus('success');
    } catch (err) {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div
        style={{
          background: accentLight,
          borderRadius: '8px',
          padding: '20px 24px',
          marginBottom: '20px',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            fontSize: '14px',
            color: accentColor,
            fontWeight: '700',
            margin: 0,
            fontFamily: "'Inter', sans-serif",
          }}
        >
          You're on the list — thanks!
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        background: '#FFFFFF',
        border: '1px solid #EDE8E0',
        borderRadius: '8px',
        padding: '20px 24px',
        marginBottom: '20px',
      }}
    >
      <p
        style={{
          fontSize: '10px',
          letterSpacing: '2px',
          color: '#A09890',
          fontWeight: '700',
          textTransform: 'uppercase',
          margin: '0 0 8px',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        Want More Like This?
      </p>
      <p
        style={{
          fontSize: '13px',
          color: '#6B6258',
          lineHeight: 1.6,
          margin: '0 0 14px',
          fontWeight: '300',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        Get future tools, frameworks, and leadership resources from Catalyst
        Leadership Co. — occasional emails, no spam.
      </p>
      <form
        name="lead-capture"
        onSubmit={handleSubmit}
        style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}
      >
        <input type="hidden" name="form-name" value="lead-capture" />
        <input type="hidden" name="profile" value={profileName} />
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          style={{
            flex: '1 1 180px',
            padding: '12px 14px',
            fontSize: '13px',
            fontFamily: "'Inter', sans-serif",
            border: '1.5px solid #DDD8CE',
            borderRadius: '4px',
            outline: 'none',
            minWidth: 0,
          }}
        />
        <button
          type="submit"
          disabled={status === 'submitting'}
          style={{
            padding: '12px 20px',
            background: accentColor,
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '4px',
            fontFamily: "'Inter', sans-serif",
            fontSize: '11px',
            fontWeight: '700',
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            opacity: status === 'submitting' ? 0.7 : 1,
          }}
        >
          {status === 'submitting' ? '...' : 'Sign Up'}
        </button>
      </form>
      {status === 'error' && (
        <p
          style={{
            fontSize: '12px',
            color: accentColor,
            marginTop: '8px',
            fontFamily: "'Inter', sans-serif",
          }}
        >
          Something went wrong — please try again.
        </p>
      )}
    </div>
  );
}

// ─── SHARE RESULT ────────────────────────────────────────────────────────────

function ShareResult({ profileName, tagline, accentColor }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareText = `I'm ${profileName} on Design Code — "${tagline}" Discover how you're designed to build:`;
    const shareUrl = window.location.origin;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Design Code by Catalyst Leadership Co.',
          text: shareText,
          url: shareUrl,
        });
      } catch (err) {
        // user cancelled — no action needed
      }
    } else {
      try {
        await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        // clipboard failed — no action needed
      }
    }
  };

  return (
    <button
      onClick={handleShare}
      style={{
        width: '100%',
        padding: '13px 16px',
        background: 'none',
        border: `1.5px solid ${accentColor}`,
        borderRadius: '4px',
        color: accentColor,
        fontFamily: "'Inter', sans-serif",
        fontSize: '11px',
        letterSpacing: '2px',
        fontWeight: '700',
        textTransform: 'uppercase',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        marginBottom: '10px',
      }}
    >
      <span>{copied ? 'Link Copied!' : `Share I'm ${profileName}`}</span>
      {!copied && <span>↗</span>}
    </button>
  );
}

function ResultsScreen({ results, name, onRestart, onViewTeam }) {
  const { primary, secondary, isDual, sorted } = results;
  const [viewingProfile, setViewingProfile] = useState(primary);

  const activeKey = viewingProfile;
  const otherKey = activeKey === primary ? secondary : primary;
  const p = PROFILES[activeKey];
  const s = PROFILES[otherKey];

  const switchProfile = (key) => {
    setViewingProfile(key);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#F7F4EF',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Hero */}
      <div
        style={{
          background: p.color,
          padding: '52px 24px 44px',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: '520px', margin: '0 auto' }}>
          {name && (
            <p
              style={{
                fontSize: '11px',
                letterSpacing: '2.5px',
                color: 'rgba(255,255,255,.65)',
                textTransform: 'uppercase',
                margin: '0 0 14px',
                fontWeight: '700',
              }}
            >
              {name.toUpperCase()}, YOU ARE
            </p>
          )}
          <h1
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '54px',
              fontWeight: '400',
              color: '#FFFFFF',
              margin: '0 0 10px',
              lineHeight: 1,
            }}
          >
            {p.name}
          </h1>
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '21px',
              fontStyle: 'italic',
              color: 'rgba(255,255,255,.8)',
              margin: '0 0 22px',
              fontWeight: '300',
            }}
          >
            {p.tagline}
          </p>
          <div
            style={{
              display: 'inline-block',
              padding: '5px 16px',
              background: 'rgba(255,255,255,.18)',
              borderRadius: '20px',
            }}
          >
            <span
              style={{
                fontSize: '10px',
                letterSpacing: '2px',
                color: 'rgba(255,255,255,.9)',
                textTransform: 'uppercase',
                fontWeight: '700',
              }}
            >
              {p.pillar}
            </span>
          </div>
        </div>
      </div>

      <div
        style={{
          maxWidth: '520px',
          margin: '0 auto',
          padding: '0 20px 72px',
          boxSizing: 'border-box',
        }}
      >
        {/* This Is You If */}
        <div
          style={{
            background: p.light,
            borderRadius: '8px',
            padding: '24px',
            margin: '24px 0 20px',
          }}
        >
          <p
            style={{
              fontSize: '10px',
              letterSpacing: '2px',
              color: p.color,
              fontWeight: '700',
              textTransform: 'uppercase',
              margin: '0 0 12px',
            }}
          >
            This Is You If
          </p>
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '19px',
              lineHeight: 1.7,
              color: '#2A2520',
              margin: 0,
              fontWeight: '400',
            }}
          >
            {p.thisIsYouIf}
          </p>
        </div>

        {/* Description */}
        <p
          style={{
            fontSize: '15px',
            lineHeight: 1.85,
            color: '#4A4540',
            margin: '0 0 24px',
            fontWeight: '300',
          }}
        >
          {p.description}
        </p>

        {/* Wiring Map */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '8px',
            padding: '24px',
            marginBottom: '20px',
            border: '1px solid #EDE8E0',
          }}
        >
          <p
            style={{
              fontSize: '10px',
              letterSpacing: '2px',
              color: p.color,
              fontWeight: '700',
              textTransform: 'uppercase',
              margin: '0 0 6px',
            }}
          >
            Your Wiring Map
          </p>
          <p
            style={{
              fontSize: '12px',
              color: '#A09890',
              margin: '0 0 16px',
              fontWeight: '300',
            }}
          >
            P = People · S = Systems
          </p>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <WiringMap profileKey={activeKey} />
          </div>
        </div>

        {/* Strength & Risk */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '8px',
            padding: '24px',
            marginBottom: '20px',
            border: '1px solid #EDE8E0',
          }}
        >
          <p
            style={{
              fontSize: '10px',
              letterSpacing: '2px',
              color: p.color,
              fontWeight: '700',
              textTransform: 'uppercase',
              margin: '0 0 16px',
            }}
          >
            Your Strength & Risk
          </p>
          {p.isEquipper ? (
            <div>
              <div
                style={{
                  padding: '12px',
                  background: '#EEF5EA',
                  borderRadius: '6px',
                  marginBottom: '12px',
                }}
              >
                <span
                  style={{
                    fontSize: '13px',
                    color: '#3B6B28',
                    fontWeight: '700',
                  }}
                >
                  You sit at the intersection of all three pillars.
                </span>
              </div>
              {[
                'If your Healthy Heart is off, you develop people for the wrong reasons.',
                'If your Healthy Relationships are shallow, your mentorship becomes transactional.',
                'If your Healthy Systems are weak, you raise people up with nowhere to place them.',
              ].map((line, i) => (
                <p
                  key={i}
                  style={{
                    fontSize: '14px',
                    lineHeight: 1.7,
                    color: '#4A4540',
                    margin: i < 2 ? '0 0 8px' : 0,
                    fontWeight: '300',
                  }}
                >
                  {line}
                </p>
              ))}
            </div>
          ) : (
            <div>
              {[
                {
                  label: 'You tend to keep',
                  value: p.strength,
                  bg: '#EEF5EA',
                  tc: '#3B6B28',
                  icon: '✓',
                },
                {
                  label: 'You risk neglecting',
                  value: p.risk,
                  bg: '#FFF7EC',
                  tc: '#B87C2A',
                  icon: '△',
                },
                {
                  label: 'Be intentional about',
                  value: p.growth + ' — your growth edge',
                  bg: p.light,
                  tc: p.color,
                  icon: '→',
                },
              ].map((row, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                    padding: '12px',
                    background: row.bg,
                    borderRadius: '6px',
                    marginBottom: i < 2 ? '8px' : 0,
                  }}
                >
                  <span style={{ fontSize: '15px', lineHeight: '22px' }}>
                    {row.icon}
                  </span>
                  <div>
                    <span
                      style={{
                        fontSize: '11px',
                        color: '#9A9288',
                        display: 'block',
                        marginBottom: '1px',
                      }}
                    >
                      {row.label}
                    </span>
                    <span
                      style={{
                        fontSize: '14px',
                        fontWeight: '700',
                        color: row.tc,
                      }}
                    >
                      {row.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Accordion Sections */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '8px',
            padding: '4px 24px',
            marginBottom: '20px',
            border: '1px solid #EDE8E0',
          }}
        >
          {[
            { title: 'How You Lead', items: p.howYouLead },
            { title: 'Where You Thrive', items: p.whereYouThrive },
            { title: 'What You Bring', items: p.whatYouBring },
            { title: 'Watch Out For', items: p.watchOutFor },
            { title: 'Habits That Help', items: p.habits },
          ].map(({ title, items }) => (
            <Accordion key={title} title={title} color={p.color}>
              <BulletList items={items} color={p.color} />
            </Accordion>
          ))}
        </div>

        {/* Scripture */}
        <div
          style={{
            borderLeft: `4px solid ${p.color}`,
            paddingLeft: '20px',
            margin: '0 0 24px',
          }}
        >
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '21px',
              fontStyle: 'italic',
              color: '#2A2520',
              lineHeight: 1.65,
              margin: '0 0 8px',
              fontWeight: '300',
            }}
          >
            "{p.scripture.verse}"
          </p>
          <p
            style={{
              fontSize: '11px',
              letterSpacing: '1.5px',
              color: p.color,
              fontWeight: '700',
              margin: 0,
              textTransform: 'uppercase',
            }}
          >
            {p.scripture.ref}
          </p>
        </div>

        {/* Secondary / Dual Profile */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '8px',
            padding: '20px 24px',
            marginBottom: '20px',
            border: '1px solid #EDE8E0',
          }}
        >
          <p
            style={{
              fontSize: '10px',
              letterSpacing: '2px',
              color: '#A09890',
              fontWeight: '700',
              textTransform: 'uppercase',
              margin: '0 0 14px',
            }}
          >
            {isDual ? 'Dual Profile' : 'Also Worth Exploring'}
          </p>

          {/* Primary clarity statement */}
          <div
            style={{
              background: p.light,
              borderRadius: '6px',
              padding: '14px 16px',
              marginBottom: '16px',
            }}
          >
            <p
              style={{
                fontSize: '13px',
                color: p.color,
                fontWeight: '700',
                margin: '0 0 6px',
              }}
            >
              {p.name} is your most aligned profile.
            </p>
            <p
              style={{
                fontSize: '13px',
                color: '#4A4540',
                fontWeight: '300',
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              {isDual
                ? `Your scores for ${p.name} and ${s.name} are very close. You carry both in meaningful measure — read both and notice which one feels like your default, especially under pressure. They are both part of how you're designed.`
                : `This is where you're most consistently and naturally wired. You may recognize pieces of other profiles in yourself — and that's completely normal. But carrying a few qualities of a profile doesn't make you that profile. Your primary is still the clearest and most accurate picture of how you're designed to build. The profile below is simply worth exploring as a secondary lens.`}
            </p>
          </div>

          {/* Secondary profile card */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              marginBottom: '16px',
            }}
          >
            <div
              style={{
                width: '5px',
                height: '44px',
                background: s.color,
                borderRadius: '3px',
                flexShrink: 0,
              }}
            />
            <div>
              <p
                style={{
                  fontSize: '17px',
                  fontFamily: "'Space Grotesk', sans-serif",
                  color: '#1A1A1A',
                  margin: '0 0 3px',
                  fontWeight: '500',
                }}
              >
                {s.name}
              </p>
              <p
                style={{
                  fontSize: '13px',
                  color: '#7A7268',
                  margin: 0,
                  lineHeight: 1.6,
                  fontWeight: '300',
                }}
              >
                {isDual
                  ? `Explore this alongside your primary — you may find yourself in both.`
                  : `You may relate to some of this. Treat it as a secondary lens, not a second identity.`}
              </p>
            </div>
          </div>
          <button
            onClick={() => switchProfile(otherKey)}
            style={{
              width: '100%',
              padding: '13px 16px',
              background: s.light,
              border: `1.5px solid ${s.color}`,
              borderRadius: '6px',
              color: s.color,
              fontFamily: "'Inter', sans-serif",
              fontSize: '12px',
              letterSpacing: '1.5px',
              fontWeight: '700',
              textTransform: 'uppercase',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            <span>Explore {s.name}</span>
            <span style={{ fontSize: '16px', lineHeight: 1 }}>→</span>
          </button>
        </div>

        {/* Back to primary */}
        {activeKey !== primary && (
          <button
            onClick={() => switchProfile(primary)}
            style={{
              width: '100%',
              padding: '13px 16px',
              background: PROFILES[primary].light,
              border: `1.5px solid ${PROFILES[primary].color}`,
              borderRadius: '6px',
              color: PROFILES[primary].color,
              fontFamily: "'Inter', sans-serif",
              fontSize: '12px',
              letterSpacing: '1.5px',
              fontWeight: '700',
              textTransform: 'uppercase',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              marginBottom: '20px',
            }}
          >
            <span style={{ fontSize: '16px', lineHeight: 1 }}>←</span>
            <span>Back to {PROFILES[primary].name} — Your Primary Profile</span>
          </button>
        )}

        {/* Score Breakdown */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '8px',
            padding: '24px',
            marginBottom: '32px',
            border: '1px solid #EDE8E0',
          }}
        >
          <p
            style={{
              fontSize: '10px',
              letterSpacing: '2px',
              color: '#A09890',
              fontWeight: '700',
              textTransform: 'uppercase',
              margin: '0 0 6px',
            }}
          >
            Full Profile Breakdown
          </p>
          <p
            style={{
              fontSize: '12px',
              color: '#B0A898',
              margin: '0 0 18px',
              fontWeight: '300',
              lineHeight: 1.6,
            }}
          >
            Your highest score is your primary profile — the clearest picture of
            how you're designed. Lower scores don't mean you lack those
            qualities; they mean those aren't your primary lane.
          </p>
          {sorted.map(([key, score]) => (
            <div key={key} style={{ marginBottom: '12px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '5px',
                }}
              >
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <span
                    style={{
                      fontSize: '13px',
                      color: '#3A3530',
                      fontWeight: key === primary ? '700' : '400',
                    }}
                  >
                    {PROFILES[key].name}
                  </span>
                  {key === primary && (
                    <span
                      style={{
                        fontSize: '9px',
                        letterSpacing: '1px',
                        background: PROFILES[key].color,
                        color: 'white',
                        padding: '2px 7px',
                        borderRadius: '10px',
                        fontWeight: '700',
                        textTransform: 'uppercase',
                      }}
                    >
                      Primary
                    </span>
                  )}
                </div>
                <span
                  style={{
                    fontSize: '12px',
                    color: PROFILES[key].color,
                    fontWeight: '700',
                  }}
                >
                  {score}/30
                </span>
              </div>
              <div
                style={{
                  height: '5px',
                  background: '#F0EDE8',
                  borderRadius: '3px',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${(score / 30) * 100}%`,
                    background: PROFILES[key].color,
                    borderRadius: '3px',
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Lead capture */}
        <LeadCapture
          profileName={p.name}
          accentColor={p.color}
          accentLight={p.light}
        />

        {/* Action buttons */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            marginBottom: '20px',
          }}
        >
          <button
            onClick={() => downloadPDF(activeKey, name, otherKey)}
            style={{
              width: '100%',
              padding: '15px 16px',
              background: p.color,
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '4px',
              fontFamily: "'Inter', sans-serif",
              fontSize: '11px',
              letterSpacing: '2.5px',
              fontWeight: '700',
              textTransform: 'uppercase',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            <span>↓</span>
            <span>Download My Profile</span>
          </button>
          <ShareResult
            profileName={p.name}
            tagline={p.tagline}
            accentColor={p.color}
          />
          <button
            onClick={onViewTeam}
            style={{
              width: '100%',
              padding: '15px 16px',
              background: '#1A1A1A',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '4px',
              fontFamily: "'Inter', sans-serif",
              fontSize: '11px',
              letterSpacing: '2.5px',
              fontWeight: '700',
              textTransform: 'uppercase',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            <span>See the Full Team Picture</span>
            <span>→</span>
          </button>
          <button
            onClick={onRestart}
            style={{
              width: '100%',
              padding: '15px',
              background: 'none',
              border: '1.5px solid #DDD8CE',
              borderRadius: '4px',
              color: '#A09890',
              fontFamily: "'Inter', sans-serif",
              fontSize: '11px',
              letterSpacing: '2.5px',
              fontWeight: '700',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            Take Assessment Again
          </button>
        </div>

        <p
          style={{
            textAlign: 'center',
            fontSize: '11px',
            color: '#C0B8B0',
            margin: '0 0 0',
            fontWeight: '300',
          }}
        >
          Healthy Heart · Healthy Relationships · Healthy Systems
        </p>
      </div>
    </div>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function DesignCodeMinistry() {
  const [screen, setScreen] = useState('welcome');
  const [name, setName] = useState('');
  const [currentPage, setCurrentPage] = useState(0);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);

  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@300;400;500;600;700&display=swap';
    document.head.appendChild(link);
  }, []);

  const handleAnswer = (questionId, score) => {
    setAnswers((prev) => ({ ...prev, [questionId]: score }));
  };

  const handlePageComplete = () => {
    if (currentPage < TOTAL_PAGES - 1) {
      setCurrentPage((p) => p + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setScreen('loading');
      setTimeout(() => {
        setResults(calculateResults(answers));
        setScreen('results');
      }, 2400);
    }
  };

  const handleRestart = () => {
    setScreen('welcome');
    setName('');
    setCurrentPage(0);
    setAnswers({});
    setResults(null);
  };

  if (screen === 'welcome')
    return (
      <WelcomeScreen
        name={name}
        setName={setName}
        onStart={() => setScreen('assessment')}
      />
    );
  if (screen === 'assessment')
    return (
      <AssessmentScreen
        questions={QUESTIONS}
        currentPage={currentPage}
        answers={answers}
        onAnswer={handleAnswer}
        onPageComplete={handlePageComplete}
        onPrev={() => {
          setCurrentPage((p) => p - 1);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  if (screen === 'loading') return <LoadingScreen name={name} />;
  if (screen === 'results')
    return (
      <ResultsScreen
        results={results}
        name={name}
        onRestart={handleRestart}
        onViewTeam={() => setScreen('team')}
      />
    );
  if (screen === 'team')
    return (
      <TeamOverviewScreen
        results={results}
        onBack={() => setScreen('results')}
      />
    );
  return null;
}
