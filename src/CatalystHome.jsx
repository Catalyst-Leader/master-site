import { useEffect, useState } from "react";
import { TEAM_HEALTH_GUMROAD_URL } from "./licenseAccess.js";

const COLORS = {
  cream: "#F7F2E9",
  white: "#FFFFFF",
  blush: "#F3E7E2",
  crimson: "#A4283A",
  crimsonDark: "#7E1E2C",
  crimsonTint: "#E8C9CD",
  ink: "#2A2521",
  slate: "#7A7268",
  slateLight: "#A8A096",
  border: "rgba(42,37,33,0.10)",
};

// ─── SPARK MARK ──────────────────────────────────────────────────────────────

function SparkMark({ size = 28, color = COLORS.crimson }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <path d="M14 1 L24 14 L14 27 L4 14 Z" fill="none" stroke={color} strokeWidth="1.5" />
      <path d="M14 7 L19 14 L14 21 L9 14 Z" fill={color} />
    </svg>
  );
}

// ─── NAV ─────────────────────────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const links = [
    { href: "#tools", label: "Tools" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Get in Touch" },
  ];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: (scrolled || menuOpen) ? "rgba(247,242,233,0.96)" : "transparent",
      backdropFilter: (scrolled || menuOpen) ? "blur(12px)" : "none",
      borderBottom: (scrolled || menuOpen) ? `1px solid ${COLORS.border}` : "1px solid transparent",
      transition: "all 0.3s ease",
    }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "18px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <a href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <SparkMark size={22} />
          <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "15px", fontWeight: "700", color: COLORS.ink, letterSpacing: "0.5px" }}>
            CATALYST <span style={{ color: COLORS.slate, fontWeight: "400" }}>LEADERSHIP CO.</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="nav-desktop" style={{ display: "flex", gap: "32px", alignItems: "center" }}>
          <a href="#tools" style={navLinkStyle}>Tools</a>
          <a href="#about" style={navLinkStyle}>About</a>
          <a href="#contact" style={{ ...navLinkStyle, padding: "9px 20px", border: `1px solid ${COLORS.crimson}`, borderRadius: "4px", color: COLORS.crimson }}>
            Get in Touch
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="nav-mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: "8px", flexDirection: "column", gap: "5px" }}
        >
          <span style={{ display: "block", width: "22px", height: "2px", background: COLORS.ink, borderRadius: "1px", transition: "transform 0.2s", transform: menuOpen ? "translateY(7px) rotate(45deg)" : "none" }} />
          <span style={{ display: "block", width: "22px", height: "2px", background: COLORS.ink, borderRadius: "1px", transition: "opacity 0.2s", opacity: menuOpen ? 0 : 1 }} />
          <span style={{ display: "block", width: "22px", height: "2px", background: COLORS.ink, borderRadius: "1px", transition: "transform 0.2s", transform: menuOpen ? "translateY(-7px) rotate(-45deg)" : "none" }} />
        </button>
      </div>

      {/* Mobile menu panel */}
      {menuOpen && (
        <div style={{ padding: "8px 24px 28px", display: "flex", flexDirection: "column", gap: "4px" }}>
          {links.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{ ...navLinkStyle, fontSize: "16px", padding: "14px 4px", borderBottom: `1px solid ${COLORS.border}`, color: COLORS.ink }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 720px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-toggle { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}

const navLinkStyle = {
  fontFamily: "'Inter', sans-serif", fontSize: "13px", fontWeight: "500",
  color: COLORS.slate, textDecoration: "none", letterSpacing: "0.3px",
};

// ─── HERO ────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section style={{ background: COLORS.cream, paddingTop: "160px", paddingBottom: "100px", position: "relative", overflow: "hidden" }}>
      {/* Ambient spark marks */}
      <div style={{ position: "absolute", top: "18%", right: "8%", opacity: 0.10 }}>
        <SparkMark size={140} color={COLORS.crimson} />
      </div>
      <div style={{ position: "absolute", bottom: "10%", left: "4%", opacity: 0.08 }}>
        <SparkMark size={90} color={COLORS.slateLight} />
      </div>

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "28px" }}>
          <div style={{ width: "32px", height: "1px", background: COLORS.crimson }} />
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", fontWeight: "600", letterSpacing: "3px", color: COLORS.crimson, textTransform: "uppercase" }}>
            Leadership Development
          </span>
        </div>

        <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(40px, 7vw, 76px)", fontWeight: "700", color: COLORS.ink, lineHeight: 1.05, letterSpacing: "-1.5px", margin: "0 0 28px", maxWidth: "820px" }}>
          Most organizations don't have a people problem.
          <br />
          <span style={{ color: COLORS.crimson }}>They have a placement problem.</span>
        </h1>

        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "22px", fontWeight: "700", color: COLORS.ink, letterSpacing: "-0.3px", margin: "0 0 14px" }}>
          From potential to purpose.
        </p>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "18px", color: COLORS.slate, lineHeight: 1.75, fontWeight: "400", maxWidth: "620px", margin: "0 0 20px" }}>
          Catalyst exists to help people know their potential, find their placement, and live their purpose.
        </p>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "16px", color: COLORS.slate, lineHeight: 1.75, fontWeight: "400", maxWidth: "620px", margin: "0 0 44px" }}>
          Catalyst Leadership Co. builds tools and frameworks that help individuals discover how they're designed to contribute — and help organizations put every person exactly where they'll thrive. For any organization built on people.
        </p>

        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          <a href="#tools" style={primaryButtonStyle}>
            Explore Design Code
          </a>
          <a href="#about" style={secondaryButtonStyle}>
            How It Works
          </a>
        </div>
      </div>
    </section>
  );
}

const primaryButtonStyle = {
  display: "inline-flex", alignItems: "center", gap: "10px",
  padding: "16px 30px", background: COLORS.crimson, color: COLORS.white,
  fontFamily: "'Inter', sans-serif", fontSize: "13px", fontWeight: "700",
  letterSpacing: "1.5px", textTransform: "uppercase", textDecoration: "none",
  borderRadius: "4px", transition: "all 0.2s",
};

const secondaryButtonStyle = {
  display: "inline-flex", alignItems: "center", gap: "10px",
  padding: "16px 30px", background: "transparent", color: COLORS.ink,
  fontFamily: "'Inter', sans-serif", fontSize: "13px", fontWeight: "700",
  letterSpacing: "1.5px", textTransform: "uppercase", textDecoration: "none",
  borderRadius: "4px", border: `1px solid ${COLORS.border}`, transition: "all 0.2s",
};

// ─── FRAMEWORK ───────────────────────────────────────────────────────────────

function Framework() {
  const pillars = [
    { name: "Healthy Heart", desc: "Vision, conviction, and creative energy — the inner drive behind everything an organization builds." },
    { name: "Healthy Relationships", desc: "How people care for, connect with, and develop one another — the culture that holds a team together." },
    { name: "Healthy Systems", desc: "The structure, follow-through, and processes that turn good intentions into lasting results." },
  ];

  return (
    <section id="about" style={{ background: COLORS.white, padding: "100px 24px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
          <div style={{ width: "32px", height: "1px", background: COLORS.crimson }} />
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", fontWeight: "600", letterSpacing: "3px", color: COLORS.crimson, textTransform: "uppercase" }}>
            The Framework
          </span>
        </div>

        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: "700", color: COLORS.ink, lineHeight: 1.2, letterSpacing: "-1px", margin: "0 0 20px", maxWidth: "640px" }}>
          One framework, built for any organization.
        </h2>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "16px", color: COLORS.slate, lineHeight: 1.8, fontWeight: "400", margin: "0 0 56px", maxWidth: "620px" }}>
          Whatever kind of organization you lead, the same truth holds: people thrive when they're placed according to how they're built. Design Code is built around three pillars every healthy organization needs.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: "0", border: `1px solid ${COLORS.border}`, borderRadius: "6px", overflow: "hidden" }} className="framework-grid">
          {pillars.map((p, i) => (
            <div key={p.name} style={{ padding: "40px 36px", background: COLORS.cream, borderRight: i < pillars.length - 1 ? `1px solid ${COLORS.border}` : "none" }} className="framework-col">
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "2.5px", color: COLORS.crimson, textTransform: "uppercase", margin: "0 0 14px" }}>
                Pillar {i + 1}
              </p>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "22px", fontWeight: "700", color: COLORS.ink, margin: "0 0 14px", letterSpacing: "-0.5px" }}>
                {p.name}
              </h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: COLORS.slate, lineHeight: 1.8, fontWeight: "400", margin: 0 }}>
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        <style>{`
          @media (max-width: 800px) {
            .framework-grid { grid-template-columns: 1fr !important; }
            .framework-col { border-right: none !important; border-bottom: 1px solid ${COLORS.border}; }
            .framework-col:last-child { border-bottom: none; }
          }
          @media (max-width: 480px) {
            .framework-col { padding: 32px 24px !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

// ─── TOOLS ───────────────────────────────────────────────────────────────────

// The Gumroad link lives in licenseAccess.js. Until it is set, this card sends people to the contact form.

function ToolCard({ eyebrow, title, description, accentColor, href, price, cta = "Launch Tool", external = true, secondaryHref, secondaryLabel }) {
  return (
    <div style={{
      background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: "8px",
      padding: "36px", display: "flex", flexDirection: "column",
      transition: "border-color 0.2s", boxShadow: "0 1px 3px rgba(42,37,33,0.04)",
    }}>
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "2.5px", color: accentColor, textTransform: "uppercase", margin: "0 0 14px" }}>
        {eyebrow}
      </p>
      <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "24px", fontWeight: "700", color: COLORS.ink, margin: price ? "0 0 6px" : "0 0 14px", letterSpacing: "-0.5px" }}>
        {title}
      </h3>
      {price && (
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", fontWeight: "600", color: COLORS.ink, margin: "0 0 14px" }}>
          {price}
        </p>
      )}
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: COLORS.slate, lineHeight: 1.75, fontWeight: "400", margin: "0 0 26px", flex: 1 }}>
        {description}
      </p>
      <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px",
        padding: "14px", background: accentColor, border: `1.5px solid ${accentColor}`,
        borderRadius: "4px", color: COLORS.white, fontFamily: "'Inter', sans-serif",
        fontSize: "12px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase",
        textDecoration: "none", transition: "all 0.2s",
      }}>
        {cta} <span>→</span>
      </a>
      {secondaryHref && (
        <a href={secondaryHref} style={{ marginTop: "14px", textAlign: "center", fontFamily: "'Inter', sans-serif", fontSize: "13px", fontWeight: "500", color: COLORS.slate, textDecoration: "underline", textUnderlineOffset: "4px" }}>
          {secondaryLabel}
        </a>
      )}
    </div>
  );
}

function Tools() {
  return (
    <section id="tools" style={{ background: COLORS.blush, padding: "100px 24px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
          <div style={{ width: "32px", height: "1px", background: COLORS.crimson }} />
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", fontWeight: "600", letterSpacing: "3px", color: COLORS.crimson, textTransform: "uppercase" }}>
            Tools
          </span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "20px", marginBottom: "56px" }}>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: "700", color: COLORS.ink, lineHeight: 1.2, letterSpacing: "-1px", margin: 0, maxWidth: "560px" }}>
            Tools
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", color: COLORS.slate, lineHeight: 1.7, fontWeight: "400", margin: 0, maxWidth: "440px" }}>
            Start with the free Design Code to discover how people are wired, then go deeper with tools that measure how healthy your team really is.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: "24px", marginBottom: "60px", alignItems: "start" }}>
          <ToolCard
            eyebrow="Free Assessment"
            title="Design Code"
            description="Discover how you're designed to build — for teams, departments, and leadership pipelines in any organization. Built around Healthy Heart, Healthy Relationships, and Healthy Systems."
            accentColor={COLORS.crimson}
            href="/design-code"
          />
          <ToolCard
            eyebrow="Premium Diagnostic"
            title="Team Health Diagnostic"
            price="$29 · one-time"
            description="See your team through your own eyes and theirs. Compare your read as a leader against your team's responses across all three pillars — with a visual score, written diagnosis, and action steps for each."
            accentColor={COLORS.crimsonDark}
            href={TEAM_HEALTH_GUMROAD_URL || "#contact"}
            cta="Get the Diagnostic"
            external={!!TEAM_HEALTH_GUMROAD_URL}
            secondaryHref="/team-health/access"
            secondaryLabel="Already have an access code? Enter it here"
          />
        </div>

        {/* Coming soon strip */}
        <div style={{ borderTop: `1px solid ${COLORS.border}`, paddingTop: "40px" }}>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "2.5px", color: COLORS.slate, textTransform: "uppercase", margin: "0 0 24px" }}>
            Beyond the Tools
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "16px", alignItems: "start" }}>
            {[
              { name: "The Blueprint Cohort", tag: "Live Cohort", live: true, desc: "A live leadership cohort where leaders learn how they're designed, build healthy teams, and put what they learn into practice together." },
              { name: "Psychological Safety Course", tag: "Course", live: true, desc: "Build a team where people speak up, take risks, and trust each other — practical steps for leaders at any level." },
              { name: "Courageous Conversations Tool", tag: "In Development", live: false, desc: "A guided tool to help you prepare for and lead the conversations that matter most, the ones most leaders put off." },
            ].map(item => (
              <div key={item.name} style={{
                border: item.live ? `1px solid ${COLORS.border}` : `1px dashed ${COLORS.border}`,
                borderRadius: "6px", padding: "22px",
                background: item.live ? COLORS.white : "rgba(255,255,255,0.5)",
                opacity: item.live ? 1 : 0.8,
              }}>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", fontWeight: "700", letterSpacing: "2px", color: item.live ? COLORS.crimson : COLORS.slate, textTransform: "uppercase", margin: "0 0 10px" }}>{item.tag}</p>
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "17px", fontWeight: "700", color: COLORS.ink, margin: "0 0 8px" }}>{item.name}</p>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: COLORS.slate, margin: 0, lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── ABOUT ───────────────────────────────────────────────────────────────────

function About() {
  return (
    <section id="about-founder" style={{ background: COLORS.white, padding: "100px 24px" }}>
      <div style={{ maxWidth: "640px", margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
          <div style={{ width: "32px", height: "1px", background: COLORS.crimson }} />
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", fontWeight: "600", letterSpacing: "3px", color: COLORS.crimson, textTransform: "uppercase" }}>
            Who's Behind This
          </span>
        </div>
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: "700", color: COLORS.ink, lineHeight: 1.2, letterSpacing: "-1px", margin: "0 0 24px" }}>
          Built by someone who works in both worlds.
        </h2>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", color: COLORS.slate, lineHeight: 1.85, fontWeight: "400", margin: "0 0 18px" }}>
          I'm Isaiah Negrón, founder of Catalyst Leadership Co. and a Learning & Development professional based in Chicago. I currently work on Iron Mountain's Global Talent Development team, where I help build and roll out leadership development programs — including manager and director-level development tracks used across a global organization.
        </p>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", color: COLORS.slate, lineHeight: 1.85, fontWeight: "400", margin: "0 0 18px" }}>
          Before that, I spent years in instructional design and employee experience — building training systems, leading change management efforts, and designing programs that help people grow into roles they didn't think they were ready for yet.
        </p>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", color: COLORS.slate, lineHeight: 1.85, fontWeight: "400", margin: "0 0 32px" }}>
          I also spend time consulting with organizational leaders on team structure and leadership development. Design Code exists because I kept seeing the same problem everywhere: talented people sitting in the wrong seat, and leaders with no clear way to figure out where everyone actually fits. This framework is my attempt to fix that — for any organization.
        </p>
        <div style={{ borderLeft: `3px solid ${COLORS.crimson}`, paddingLeft: "20px" }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", fontWeight: "600", letterSpacing: "3px", color: COLORS.crimson, textTransform: "uppercase", marginBottom: "8px" }}>
            Our Vision
          </div>
          <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "19px", fontWeight: "500", color: COLORS.ink, lineHeight: 1.5, margin: 0 }}>
            A world where the right person is in the right seat, the right team is built around them, and the right systems hold it all together.
          </p>
        </div>
      </div>
    </section>
  );
}

function QuoteBand() {
  return (
    <section style={{ background: COLORS.blush, padding: "80px 24px", textAlign: "center" }}>
      <div style={{ maxWidth: "760px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px", opacity: 0.8 }}>
          <SparkMark size={32} color={COLORS.crimson} />
        </div>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(22px, 3.6vw, 34px)", fontWeight: "700", color: COLORS.ink, lineHeight: 1.3, letterSpacing: "-0.5px", margin: 0 }}>
          Leaders who know themselves. Teams that trust each other. <span style={{ color: COLORS.crimson }}>Organizations that are built to last.</span>
        </p>
      </div>
    </section>
  );
}

// ─── CONTACT / FOOTER ────────────────────────────────────────────────────────

function Contact() {
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    const form = e.target;
    const data = new FormData(form);
    try {
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString(),
      });
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" style={{ background: COLORS.cream, padding: "100px 24px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "start" }} className="contact-grid">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
            <div style={{ width: "32px", height: "1px", background: COLORS.crimson }} />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", fontWeight: "600", letterSpacing: "3px", color: COLORS.crimson, textTransform: "uppercase" }}>
              Work With Catalyst
            </span>
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(28px, 4vw, 40px)", fontWeight: "700", color: COLORS.ink, lineHeight: 1.2, letterSpacing: "-1px", margin: "0 0 16px", maxWidth: "480px" }}>
            Have a team that needs to be placed right?
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", color: COLORS.slate, lineHeight: 1.7, fontWeight: "400", margin: 0, maxWidth: "440px" }}>
            Reach out for consulting, workshops, or custom development frameworks built around your team's specific structure. Send a note and I'll get back to you directly.
          </p>
        </div>

        <div>
          {status === "success" ? (
            <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: "8px", padding: "36px", textAlign: "center" }}>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "20px", fontWeight: "700", color: COLORS.ink, margin: "0 0 8px" }}>Message sent.</p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: COLORS.slate, margin: 0 }}>Thanks for reaching out — I'll get back to you soon.</p>
            </div>
          ) : (
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: "14px" }}
            >
              <input type="hidden" name="form-name" value="contact" />
              <input
                type="text" name="name" placeholder="Your name" required
                style={inputStyle}
              />
              <input
                type="email" name="email" placeholder="Email address" required
                style={inputStyle}
              />
              <input
                type="text" name="organization" placeholder="Organization name"
                style={inputStyle}
              />
              <textarea
                name="message" placeholder="What are you hoping to work on?" rows={4} required
                style={{ ...inputStyle, resize: "vertical", fontFamily: "'Inter', sans-serif" }}
              />
              <button
                type="submit"
                disabled={status === "submitting"}
                style={{
                  display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px",
                  padding: "16px", background: COLORS.crimson, color: COLORS.white,
                  fontFamily: "'Inter', sans-serif", fontSize: "13px", fontWeight: "700",
                  letterSpacing: "1.5px", textTransform: "uppercase", border: "none",
                  borderRadius: "4px", cursor: "pointer", opacity: status === "submitting" ? 0.7 : 1,
                }}
              >
                {status === "submitting" ? "Sending..." : "Send Message →"}
              </button>
              {status === "error" && (
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: COLORS.crimson, margin: 0 }}>
                  Something went wrong — please try again or email hello@catalystleadership.co directly.
                </p>
              )}
            </form>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 800px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

const inputStyle = {
  padding: "14px 16px", fontSize: "14px", fontFamily: "'Inter', sans-serif",
  border: `1px solid ${COLORS.border}`, borderRadius: "4px", background: COLORS.white,
  color: COLORS.ink, outline: "none", width: "100%", boxSizing: "border-box",
};

function Footer() {
  return (
    <footer style={{ background: COLORS.white, borderTop: `1px solid ${COLORS.border}`, padding: "36px 24px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <SparkMark size={18} />
          <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "13px", fontWeight: "700", color: COLORS.ink, letterSpacing: "0.5px" }}>
            CATALYST <span style={{ color: COLORS.slate, fontWeight: "400" }}>LEADERSHIP CO.</span>
          </span>
        </div>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: COLORS.slateLight, margin: 0 }}>
          From potential to purpose.
        </p>
        <a href="/privacy" style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: COLORS.slateLight, textDecoration: "none" }}>
          Privacy Policy
        </a>
      </div>
    </footer>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function CatalystHome() {
  useEffect(() => {
    const link1 = document.createElement("link");
    link1.rel = "stylesheet";
    link1.href = "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@400;500;600;700&display=swap";
    document.head.appendChild(link1);
  }, []);

  return (
    <div style={{ background: COLORS.cream, minHeight: "100vh" }}>
      <Nav />
      <Hero />
      <Framework />
      <Tools />
      <QuoteBand />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}