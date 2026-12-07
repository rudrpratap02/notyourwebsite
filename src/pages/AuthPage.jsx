import { useState, useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';

export default function AuthPage() {
  // null = checking session, true = valid cookie, false = not logged in
  const [isAuthenticated, setIsAuthenticated] = useState(null);

  useEffect(() => {
    // Uses relative '/api/me' so it works automatically on Vercel without localhost or CORS
    fetch('/api/me')
      .then((res) => setIsAuthenticated(res.ok))
      .catch(() => setIsAuthenticated(false));
  }, []);

  // Wait until /api/me finishes checking the cookie
  if (isAuthenticated === null) {
    return <p>Checking access...</p>;
  }

  // If authenticated, render the protected child route (<Scroll /> or <CountdownTimer />);
  // otherwise bounce back to your LoginPage at "/"
  return isAuthenticated ? <Outlet /> : <Navigate to="/" replace />;
}