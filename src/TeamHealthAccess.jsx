import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ExpandedGuide from './TeamHealthGuide.jsx';
import {
  TEAM_HEALTH_GUMROAD_URL,
  useTeamHealthAccess,
  verifyKey,
  saveKey,
  clearKey,
  getStoredKey,
  getSessions,
  saveSession,
  thApi,
} from './licenseAccess.js';

const COLORS = {
  cream: '#F7F2E9',
  white: '#FFFFFF',
  blush: '#F3E7E2',
  crimson: '#A4283A',
  crimsonDark: '#7E1E2C',
  ink: '#2A2521',
  slate: '#7A7268',
  slateLight: '#A8A096',
  border: 'rgba(42,37,33,0.10)',
};

function SparkMark({ size = 22, color = COLORS.crimson }) {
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

const primaryBtn = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '10px',
  padding: '16px 32px',
  background: COLORS.crimson,
  color: COLORS.white,
  border: 'none',
  fontFamily: "'Inter', sans-serif",
  fontSize: '13px',
  fontWeight: '700',
  letterSpacing: '1.5px',
  textTransform: 'uppercase',
  textDecoration: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
};

export default function TeamHealthAccess() {
  const status = useTeamHealthAccess();
  const navigate = useNavigate();
  const [teamName, setTeamName] = useState('');
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState('');
  const [sessions, setSessions] = useState([]);
  const [unlocked, setUnlocked] = useState(false);
  const [signedOut, setSignedOut] = useState(false);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@300;400;500;600;700&display=swap';
    document.head.appendChild(link);
  }, []);

  const granted = !signedOut && (unlocked || status === 'granted');
  const checking = !granted && status === 'checking' && !signedOut;

  const submit = async (e) => {
    e.preventDefault();
    const key = code.trim();
    if (!key) return;
    setBusy(true);
    setError('');
    const r = await verifyKey(key);
    setBusy(false);
    if (r.ok) {
      saveKey(key);
      setSignedOut(false);
      setUnlocked(true);
    } else if (r.reason === 'invalid') {
      setError(
        "That code wasn't recognized. Copy it exactly from your Gumroad receipt email and try again."
      );
    } else {
      setError(
        "We couldn't check your code just now. Please try again in a moment."
      );
    }
  };

  useEffect(() => {
    setSessions(getSessions());
  }, [unlocked, status]);

  const startSession = async (e) => {
    e.preventDefault();
    setCreating(true);
    setCreateError('');
    const r = await thApi('create', {
      license_key: getStoredKey(),
      team_name: teamName,
    });
    setCreating(false);
    if (r.ok) {
      saveSession({
        id: r.data.id,
        token: r.data.token,
        teamName: r.data.team_name,
      });
      navigate(`/team-health/session/${r.data.id}`);
    } else if (r.status === 403) {
      setCreateError(
        "We couldn't confirm your purchase. Try signing out and entering your code again."
      );
    } else {
      setCreateError(
        'Something went wrong starting your session. Please try again.'
      );
    }
  };

  const signOut = () => {
    clearKey();
    setUnlocked(false);
    setSignedOut(true);
    setCode('');
  };

  return (
    <div
      style={{
        background: COLORS.cream,
        minHeight: '100vh',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Nav */}
      <div
        style={{
          background: 'rgba(247,242,233,0.95)',
          backdropFilter: 'blur(12px)',
          borderBottom: `1px solid ${COLORS.border}`,
          padding: '18px 24px',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}
      >
        <div
          style={{
            maxWidth: '1100px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <a
            href="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              textDecoration: 'none',
            }}
          >
            <SparkMark />
            <span
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '15px',
                fontWeight: '700',
                color: COLORS.ink,
                letterSpacing: '0.5px',
              }}
            >
              CATALYST{' '}
              <span style={{ color: COLORS.slate, fontWeight: '400' }}>
                LEADERSHIP CO.
              </span>
            </span>
          </a>
          <a
            href="/team-health"
            style={{
              fontSize: '13px',
              color: COLORS.slate,
              textDecoration: 'none',
              fontWeight: '500',
            }}
          >
            ← About the Diagnostic
          </a>
        </div>
      </div>

      {checking && (
        <div
          style={{
            padding: '120px 24px',
            textAlign: 'center',
            color: COLORS.slate,
            fontSize: '14px',
          }}
        >
          Checking your access…
        </div>
      )}

      {/* LOCKED */}
      {!checking && !granted && (
        <div style={{ padding: '80px 24px' }}>
          <div style={{ maxWidth: '480px', margin: '0 auto' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '20px',
              }}
            >
              <div
                style={{
                  width: '32px',
                  height: '1px',
                  background: COLORS.crimson,
                }}
              />
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: '600',
                  letterSpacing: '3px',
                  color: COLORS.crimson,
                  textTransform: 'uppercase',
                }}
              >
                Team Health Diagnostic
              </span>
            </div>
            <h1
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 'clamp(28px, 5vw, 40px)',
                fontWeight: '700',
                color: COLORS.ink,
                lineHeight: 1.1,
                letterSpacing: '-1px',
                margin: '0 0 14px',
              }}
            >
              Enter your access code
            </h1>
            <p
              style={{
                fontSize: '15px',
                color: COLORS.slate,
                lineHeight: 1.75,
                fontWeight: '300',
                margin: '0 0 28px',
              }}
            >
              Your code is in the receipt email from Gumroad, sent right after
              you purchased. It stays saved on this device, so you only need to
              enter it once.
            </p>
            <form
              onSubmit={submit}
              style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
            >
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="XXXXXXXX-XXXXXXXX-XXXXXXXX-XXXXXXXX"
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                style={{
                  padding: '16px',
                  fontSize: '15px',
                  fontFamily: "'Inter', sans-serif",
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: '4px',
                  background: COLORS.white,
                  color: COLORS.ink,
                  outline: 'none',
                  width: '100%',
                  boxSizing: 'border-box',
                  letterSpacing: '1px',
                }}
              />
              <button
                type="submit"
                disabled={busy || !code.trim()}
                style={{
                  ...primaryBtn,
                  opacity: busy || !code.trim() ? 0.6 : 1,
                }}
              >
                {busy ? 'Checking…' : 'Unlock'}
              </button>
              {error && (
                <p
                  style={{
                    fontSize: '13px',
                    color: COLORS.crimson,
                    margin: 0,
                    lineHeight: 1.6,
                  }}
                >
                  {error}
                </p>
              )}
            </form>
            <div
              style={{
                borderTop: `1px solid ${COLORS.border}`,
                marginTop: '36px',
                paddingTop: '24px',
              }}
            >
              <p
                style={{
                  fontSize: '14px',
                  color: COLORS.slate,
                  lineHeight: 1.7,
                  margin: '0 0 10px',
                  fontWeight: '300',
                }}
              >
                Don't have a code yet?{' '}
                <a
                  href={TEAM_HEALTH_GUMROAD_URL || '/team-health'}
                  {...(TEAM_HEALTH_GUMROAD_URL
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  style={{ color: COLORS.crimson, fontWeight: '600' }}
                >
                  Get the Diagnostic · $29
                </a>
              </p>
              <p
                style={{
                  fontSize: '13px',
                  color: COLORS.slateLight,
                  lineHeight: 1.7,
                  margin: 0,
                  fontWeight: '300',
                }}
              >
                Can't find your email? Check spam, or{' '}
                <a href="/#contact" style={{ color: COLORS.slate }}>
                  send us a note
                </a>{' '}
                and we'll sort it out.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* UNLOCKED */}
      {granted && (
        <>
          <div style={{ background: COLORS.ink, padding: '64px 24px' }}>
            <div style={{ maxWidth: '720px', margin: '0 auto' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '20px',
                }}
              >
                <div
                  style={{
                    width: '32px',
                    height: '1px',
                    background: COLORS.crimson,
                  }}
                />
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: '600',
                    letterSpacing: '3px',
                    color: COLORS.crimson,
                    textTransform: 'uppercase',
                  }}
                >
                  Your Access
                </span>
              </div>
              <h1
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 'clamp(30px, 5vw, 46px)',
                  fontWeight: '700',
                  color: COLORS.cream,
                  lineHeight: 1.05,
                  letterSpacing: '-1.2px',
                  margin: '0 0 16px',
                }}
              >
                Team Health Diagnostic
              </h1>
              <p
                style={{
                  fontSize: '16px',
                  color: COLORS.slateLight,
                  lineHeight: 1.75,
                  fontWeight: '300',
                  margin: '0 0 32px',
                  maxWidth: '540px',
                }}
              >
                You're in. Run the diagnostic on paper with the printable kit,
                or start a digital session where your team answers online. The
                expanded guide below helps you read the results either way.
              </p>
              <div
                style={{
                  display: 'flex',
                  gap: '20px',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                }}
              >
                <a
                  href="/team-health/print"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={primaryBtn}
                >
                  <span>↓</span> Open the Print Kit
                </a>
                <button
                  onClick={signOut}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: COLORS.slateLight,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '13px',
                    textDecoration: 'underline',
                    textUnderlineOffset: '4px',
                    cursor: 'pointer',
                  }}
                >
                  Sign out on this device
                </button>
              </div>
            </div>
          </div>
          {/* Digital option */}
          <div
            style={{
              background: COLORS.white,
              padding: '64px 24px',
              borderBottom: `1px solid ${COLORS.border}`,
            }}
          >
            <div style={{ maxWidth: '720px', margin: '0 auto' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '16px',
                }}
              >
                <div
                  style={{
                    width: '32px',
                    height: '1px',
                    background: COLORS.crimson,
                  }}
                />
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: '600',
                    letterSpacing: '3px',
                    color: COLORS.crimson,
                    textTransform: 'uppercase',
                  }}
                >
                  Digital Option
                </span>
              </div>
              <h2
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 'clamp(24px, 4vw, 34px)',
                  fontWeight: '700',
                  color: COLORS.ink,
                  lineHeight: 1.2,
                  letterSpacing: '-0.5px',
                  margin: '0 0 12px',
                }}
              >
                Run it online with your team.
              </h2>
              <p
                style={{
                  fontSize: '15px',
                  color: COLORS.slate,
                  lineHeight: 1.75,
                  fontWeight: '300',
                  margin: '0 0 24px',
                }}
              >
                Start a session, share one link, and your team answers
                anonymously from their phones. You answer too, then see your
                read side by side with your team's, with a written diagnosis and
                action steps for each pillar.
              </p>
              <form
                onSubmit={startSession}
                style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}
              >
                <input
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="Team name (e.g. Youth Ministry Leaders)"
                  maxLength={80}
                  required
                  style={{
                    flex: '1 1 260px',
                    padding: '15px 16px',
                    fontSize: '14px',
                    fontFamily: "'Inter', sans-serif",
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: '4px',
                    background: COLORS.cream,
                    color: COLORS.ink,
                    outline: 'none',
                  }}
                />
                <button
                  type="submit"
                  disabled={creating || !teamName.trim()}
                  style={{
                    ...primaryBtn,
                    opacity: creating || !teamName.trim() ? 0.6 : 1,
                  }}
                >
                  {creating ? 'Starting…' : 'Start a Session'}
                </button>
              </form>
              {createError && (
                <p
                  style={{
                    fontSize: '13px',
                    color: COLORS.crimson,
                    margin: '12px 0 0',
                  }}
                >
                  {createError}
                </p>
              )}

              {sessions.length > 0 && (
                <div style={{ marginTop: '32px' }}>
                  <p
                    style={{
                      fontSize: '11px',
                      fontWeight: '700',
                      letterSpacing: '2px',
                      color: COLORS.slate,
                      textTransform: 'uppercase',
                      margin: '0 0 12px',
                    }}
                  >
                    Your sessions on this device
                  </p>
                  {sessions.map((s) => (
                    <a
                      key={s.id}
                      href={`/team-health/session/${s.id}`}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '14px 16px',
                        border: `1px solid ${COLORS.border}`,
                        borderRadius: '6px',
                        marginBottom: '8px',
                        textDecoration: 'none',
                        color: COLORS.ink,
                        fontSize: '14px',
                        fontWeight: '500',
                      }}
                    >
                      <span>{s.teamName}</span>
                      <span style={{ color: COLORS.crimson }}>Open →</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
          <ExpandedGuide />
        </>
      )}

      <div
        style={{
          background: COLORS.white,
          borderTop: `1px solid ${COLORS.border}`,
          padding: '28px 24px',
        }}
      >
        <div
          style={{
            maxWidth: '1100px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '13px',
              fontWeight: '700',
              color: COLORS.ink,
            }}
          >
            CATALYST{' '}
            <span style={{ color: COLORS.slate, fontWeight: '400' }}>
              LEADERSHIP CO.
            </span>
          </span>
          <p style={{ fontSize: '12px', color: COLORS.slateLight, margin: 0 }}>
            Healthy Heart · Healthy Relationships · Healthy Systems
          </p>
        </div>
      </div>
    </div>
  );
}
