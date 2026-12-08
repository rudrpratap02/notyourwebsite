import jwt from 'jsonwebtoken';

export default function handler(req, res) {
  const cookieHeader = req.headers.cookie || '';
  const match = cookieHeader.match(/(?:^|;\s*)vault_token=([^;]+)/);
  const token = match ? match[1] : null;

  if (!token) {
    return res.status(401).json({ authenticated: false });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded.vaultAuthenticated) {
      return res.status(401).json({ authenticated: false });
    }

    // Optional: send private HomePage data only after cookie verification
    const secretData = process.env.VAULT_SECRET_DATA
      ? JSON.parse(process.env.VAULT_SECRET_DATA)
      : null;

    return res.status(200).json({ authenticated: true, data: secretData });
  } catch {
    return res.status(401).json({ authenticated: false });
  }
}