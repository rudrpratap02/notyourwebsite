import { useState, useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const API_URL = 'http://localhost:3000';

function AuthPage() {
  // null = checking backend, true = valid session, false = unauthorized
  const [isAuthenticated, setIsAuthenticated] = useState(null);

  useEffect(() => {
    // Check with Express if the HttpOnly cookie is valid
    fetch(`${API_URL}/api/me`, { credentials: 'include' })
      .then((res) => setIsAuthenticated(res.ok))
      .catch(() => setIsAuthenticated(false));
  }, []);

  // Wait for the check to finish before rendering anything
  if (isAuthenticated === null) {
    return <p>Checking access...</p>;
  }

  // If authenticated, <Outlet /> renders whichever nested route matched;
  // otherwise, redirect back to the LoginPage ("/")
  return isAuthenticated ? <Outlet /> : <Navigate to="/" replace />;
}

export default AuthPage;