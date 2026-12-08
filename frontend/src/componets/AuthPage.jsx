import { useState, useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';

function AuthPage() {
  // null = checking backend, true = valid cookie, false = not logged in
  const [isAuthenticated, setIsAuthenticated] = useState(null);

  useEffect(() => {
    fetch('/api/me')
      .then((res) => setIsAuthenticated(res.ok))
      .catch(() => setIsAuthenticated(false));
  }, []);

  // Wait for /api/me to respond before deciding
  if (isAuthenticated === null) {
    return <p>Checking access...</p>;
  }

  // If authenticated, render the protected child route (<Present />);
  // otherwise redirect to /puzzle
  return isAuthenticated ? <Outlet /> : <Navigate to="/puzzle" replace />;
}

export default AuthPage;