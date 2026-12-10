import { useEffect, useState } from "react";

// Paste your Gumroad product link here once it's live
// (e.g. "https://yourname.gumroad.com/l/team-health").
export const TEAM_HEALTH_GUMROAD_URL = "";

const STORAGE_KEY = "catalyst_th_license";

function readKey() {
  try { return localStorage.getItem(STORAGE_KEY) || ""; } catch (e) { return ""; }
}
export function saveKey(key) {
  try { localStorage.setItem(STORAGE_KEY, key); } catch (e) { /* private mode */ }
}
export function clearKey() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
}

// Returns { ok: true } | { ok: false, reason: "invalid" | "network" }
export async function verifyKey(key) {
  try {
    const res = await fetch("/.netlify/functions/verify-license", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ license_key: key }),
    });
    const data = await res.json();
    if (data.valid) return { ok: true };
    return { ok: false, reason: data.error === "invalid" ? "invalid" : "network" };
  } catch (e) {
    return { ok: false, reason: "network" };
  }
}

// status: "checking" | "granted" | "denied"
export function useTeamHealthAccess() {
  const [status, setStatus] = useState("checking");
  useEffect(() => {
    const key = readKey();
    if (!key) { setStatus("denied"); return; }
    let live = true;
    verifyKey(key).then((r) => {
      if (!live) return;
      if (r.ok) setStatus("granted");
      else { if (r.reason === "invalid") clearKey(); setStatus("denied"); }
    });
    return () => { live = false; };
  }, []);
  return status;
}

export function getStoredKey() { return readKey(); }

// ── Digital sessions ─────────────────────────────────────────────────────────
const SESSIONS_KEY = "catalyst_th_sessions";

export function getSessions() {
  try { return JSON.parse(localStorage.getItem(SESSIONS_KEY) || "[]"); } catch (e) { return []; }
}
export function saveSession(sess) {
  const list = getSessions().filter((x) => x.id !== sess.id);
  list.unshift({ id: sess.id, token: sess.token, teamName: sess.teamName, createdAt: Date.now() });
  try { localStorage.setItem(SESSIONS_KEY, JSON.stringify(list.slice(0, 25))); } catch (e) { /* ignore */ }
}
export function getSessionToken(id) {
  const found = getSessions().find((x) => x.id === id);
  return found ? found.token : "";
}

// Talks to the Netlify function. Returns { ok, status, data }.
export async function thApi(action, payload = {}) {
  try {
    const res = await fetch("/.netlify/functions/th-api", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, ...payload }),
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
  } catch (e) {
    return { ok: false, status: 0, data: {} };
  }
}