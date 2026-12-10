// Netlify Function: checks a Gumroad license key.
// Needs one environment variable in Netlify: GUMROAD_PRODUCT_ID
// (Site configuration → Environment variables).

export const handler = async (event) => {
  const headers = {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store',
  };

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ valid: false, error: 'method' }),
    };
  }

  let licenseKey = '';
  try {
    licenseKey = String(
      JSON.parse(event.body || '{}').license_key || ''
    ).trim();
  } catch (e) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ valid: false, error: 'bad_request' }),
    };
  }

  // Optional test code (set TEST_ACCESS_CODE in Netlify; delete the variable to turn it off)
  const testCode = process.env.TEST_ACCESS_CODE;
  if (testCode && licenseKey === testCode.trim()) {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ valid: true, error: null }),
    };
  }

  const productId = process.env.GUMROAD_PRODUCT_ID;
  if (!productId) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ valid: false, error: 'not_configured' }),
    };
  }
  if (!licenseKey || licenseKey.length > 100) {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ valid: false, error: 'invalid' }),
    };
  }

  try {
    const res = await fetch('https://api.gumroad.com/v2/licenses/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        product_id: productId,
        license_key: licenseKey,
        increment_uses_count: 'false',
      }).toString(),
    });
    const data = await res.json().catch(() => ({}));
    const p = data.purchase || {};
    const valid =
      data.success === true && !p.refunded && !p.chargebacked && !p.disputed;

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ valid, error: valid ? null : 'invalid' }),
    };
  } catch (e) {
    return {
      statusCode: 502,
      headers,
      body: JSON.stringify({ valid: false, error: 'upstream' }),
    };
  }
};
