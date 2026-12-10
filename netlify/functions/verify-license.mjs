// Netlify Function: checks a Gumroad license key (or the optional test code).
// Netlify environment variables used:
//   GUMROAD_PRODUCT_ID  - your Gumroad product ID
//   TEST_ACCESS_CODE    - optional test code (delete the variable to turn it off)

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

export default async (req) => {
  if (req.method !== "POST") return json({ valid: false, error: "method" }, 405);

  let licenseKey = "";
  try {
    const body = await req.json();
    licenseKey = String(body.license_key || "").trim();
  } catch (e) {
    return json({ valid: false, error: "bad_request" }, 400);
  }

  // TEST_ACCESS_CODE can hold one code, or several separated by commas.
  const testCodes = (process.env.TEST_ACCESS_CODE || "").split(",").map((c) => c.trim()).filter(Boolean);
  if (licenseKey && testCodes.includes(licenseKey)) {
    return json({ valid: true, error: null });
  }

  const productId = process.env.GUMROAD_PRODUCT_ID;
  if (!productId) return json({ valid: false, error: "not_configured" }, 500);
  if (!licenseKey || licenseKey.length > 100) return json({ valid: false, error: "invalid" });

  try {
    const res = await fetch("https://api.gumroad.com/v2/licenses/verify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        product_id: productId,
        license_key: licenseKey,
        increment_uses_count: "false",
      }).toString(),
    });
    const data = await res.json().catch(() => ({}));
    const p = data.purchase || {};
    const valid = data.success === true && !p.refunded && !p.chargebacked && !p.disputed;
    return json({ valid, error: valid ? null : "invalid" });
  } catch (e) {
    return json({ valid: false, error: "upstream" }, 502);
  }
};