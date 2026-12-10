import { useEffect } from 'react';

const COLORS = {
  cream: '#F7F2E9',
  crimson: '#A4283A',
  ink: '#2A2521',
  slate: '#7A7268',
  slateLight: '#A8A096',
};

function SparkMark({ size = 48, color = COLORS.crimson }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <path
        d="M14 1 L24 14 L14 27 L4 14 Z"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
      />
      <path d="M14 7 L19 14 L14 21 L9 14 Z" fill={color} />
    </svg>
  );
}

export default function NotFound() {
  useEffect(() => {
    const link1 = document.createElement('link');
    link1.rel = 'stylesheet';
    link1.href =
      'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@400;500;600;700&display=swap';
    document.head.appendChild(link1);
  }, []);

  return (
    <div
      style={{
        background: COLORS.cream,
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        fontFamily: "'Inter', sans-serif",
        textAlign: 'center',
      }}
    >
      <div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: '24px',
            opacity: 0.5,
          }}
        >
          <SparkMark />
        </div>
        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '13px',
            fontWeight: '700',
            letterSpacing: '3px',
            color: COLORS.crimson,
            textTransform: 'uppercase',
            margin: '0 0 16px',
          }}
        >
          404
        </p>
        <h1
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(28px, 5vw, 44px)',
            fontWeight: '700',
            color: COLORS.ink,
            letterSpacing: '-1px',
            margin: '0 0 16px',
          }}
        >
          This page hasn't been placed yet.
        </h1>
        <p
          style={{
            fontSize: '15px',
            color: COLORS.slate,
            lineHeight: 1.7,
            margin: '0 0 32px',
            maxWidth: '400px',
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          The page you're looking for doesn't exist — but the rest of the site
          does.
        </p>
        <a
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '16px 30px',
            background: COLORS.crimson,
            color: '#FFFFFF',
            fontSize: '13px',
            fontWeight: '700',
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            textDecoration: 'none',
            borderRadius: '4px',
          }}
        >
          Back to Home →
        </a>
      </div>
    </div>
  );
}
