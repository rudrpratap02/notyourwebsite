import argon2 from 'argon2';
import jwt from 'jsonwebtoken';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const { password } = body;

    const hash = process.env.SITE_PASSWORD_HASH;
    const secret = process.env.JWT_SECRET;

    if (!hash || !secret) {
      return res.status(500).json({ error: 'Server missing environment variables' });
    }

    if (!password || !(await argon2.verify(hash, password))) {
      return res.status(401).json({ error: 'Incorrect Password' });
    }

    const token = jwt.sign({ authenticated: true }, secret, { expiresIn: '2h' });

    res.setHeader(
      'Set-Cookie',
      `auth_token=${token}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=7200`
    );

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('Login API error:', err);
    return res.status(500).json({ error: err.message });
  }
}