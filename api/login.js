const argon2 = require('argon2');
const jwt = require('jsonwebtoken');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  // Handle both parsed objects and raw JSON strings safely
  const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
  const { password } = body;

  const hash = process.env.SITE_PASSWORD_HASH;
  const secret = process.env.JWT_SECRET;

  if (!hash || !secret) {
    return res.status(500).json({ error: 'Missing SITE_PASSWORD_HASH or JWT_SECRET on server' });
  }

  if (!password) {
    return res.status(400).json({ error: 'Server received empty password' });
  }

  try {
    const isValid = await argon2.verify(hash, password);
    if (!isValid) {
      return res.status(401).json({ error: 'Incorrect password' });
    }

    const token = jwt.sign({ authenticated: true }, secret, { expiresIn: '2h' });

    res.setHeader(
      'Set-Cookie',
      `auth_token=${token}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=7200`
    );

    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: 'Hash format error: ' + err.message });
  }
};