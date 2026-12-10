import { useEffect } from "react";

const COLORS = {
  cream: "#F7F2E9",
  white: "#FFFFFF",
  crimson: "#A4283A",
  ink: "#2A2521",
  slate: "#7A7268",
  slateLight: "#A8A096",
  border: "rgba(42,37,33,0.10)",
};

function SparkMark({ size = 22, color = COLORS.crimson }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <path d="M14 1 L24 14 L14 27 L4 14 Z" fill="none" stroke={color} strokeWidth="1.5" />
      <path d="M14 7 L19 14 L14 21 L9 14 Z" fill={color} />
    </svg>
  );
}

export default function PrivacyPolicy() {
  useEffect(() => {
    const link1 = document.createElement("link");
    link1.rel = "stylesheet";
    link1.href = "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@400;500;600;700&display=swap";
    document.head.appendChild(link1);
  }, []);

  return (
    <div style={{ background: COLORS.cream, minHeight: "100vh", fontFamily: "'Inter', sans-serif" }}>
      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "60px 24px 100px" }}>
        <a href="/" style={{ display: "inline-flex", alignItems: "center", gap: "10px", textDecoration: "none", marginBottom: "48px" }}>
          <SparkMark />
          <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "15px", fontWeight: "700", color: COLORS.ink, letterSpacing: "0.5px" }}>
            CATALYST <span style={{ color: COLORS.slate, fontWeight: "400" }}>LEADERSHIP CO.</span>
          </span>
        </a>

        <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(32px, 5vw, 48px)", fontWeight: "700", color: COLORS.ink, letterSpacing: "-1px", margin: "0 0 12px" }}>
          Privacy Policy
        </h1>
        <p style={{ fontSize: "13px", color: COLORS.slateLight, margin: "0 0 40px" }}>
          Last updated: June 2026
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          <Section title="What We Collect">
            When you take a Design Code assessment, you may optionally enter your name to personalize your results and PDF report. If you choose to share your email to receive your results or future resources, we collect that email address. Your assessment answers and resulting profile are <strong>not</strong> stored on our servers — they exist only in your browser session and in the PDF you download.
          </Section>

          <Section title="How We Use It">
            Any email address you provide is used solely to send you your results, occasional updates about Catalyst Leadership Co. tools and resources, and to follow up if you've expressed interest in working with us. We do not sell, rent, or share your information with third parties.
          </Section>

          <Section title="Analytics">
            We use privacy-conscious analytics to understand how many people visit this site and use our tools, so we can improve them. This data is aggregated and anonymous — it does not identify you personally.
          </Section>

          <Section title="Contact Forms">
            Messages submitted through our contact form are delivered to Catalyst Leadership Co. for the purpose of responding to your inquiry. We retain this information only as long as needed to address your request.
          </Section>

          <Section title="Your Choices">
            You can use Design Code without providing your name or email — both fields are optional. If you've shared your email and would like it removed from our records, contact us at hello@catalystleadership.co and we'll take care of it promptly.
          </Section>

          <Section title="Questions">
            If you have any questions about this policy or how your information is handled, reach out at hello@catalystleadership.co.
          </Section>
        </div>

        <a href="/" style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginTop: "56px", color: COLORS.crimson, fontSize: "13px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", textDecoration: "none" }}>
          ← Back to Home
        </a>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div>
      <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "18px", fontWeight: "700", color: COLORS.ink, margin: "0 0 8px" }}>{title}</h2>
      <p style={{ fontSize: "14px", color: COLORS.slate, lineHeight: 1.8, margin: 0, fontWeight: "400" }}>{children}</p>
    </div>
  );
}