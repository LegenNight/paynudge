export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }
  const { product_id, license_key } = req.body || {};
  const pid = product_id || process.env.GUMROAD_PRODUCT_ID || 'rdbNfsfkspXd8NUXliL9mw==';
  if (!pid || !license_key) {
    return res.status(400).json({ success: false, message: 'Missing product_id or license_key' });
  }
  try {
    const params = new URLSearchParams({
      product_id: pid,
      license_key: String(license_key).trim(),
      increment_uses_count: 'true'
    });
    const r = await fetch('https://api.gumroad.com/v2/licenses/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString()
    });
    const data = await r.json();
    return res.status(r.ok ? 200 : 400).json(data);
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Verification error' });
  }
}
