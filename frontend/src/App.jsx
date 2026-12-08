import { lazy } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import VaultLogin from './pages/VaultLogin';
import VaultAuthPage from './componets/VaultAuthPage';
import AuthPage from './componets/AuthPage';

// Lazy-loaded: browser does NOT download these JS bundles until VaultAuthPage unlocks
const HomePage = lazy(() => import('./pages/HomePage'));
const Scroll = lazy(() => import('./pages/Scroll'));
const CountdownTimer = lazy(() => import('./componets/CountdownTimer'));
const LoginPagev1 = lazy(() => import('./pages/LoginPagev1'));
const Present = lazy(() => import('./pages/Present'));

function App() {
  return (
    <Router>
      <Routes>
        {/* Entry route: First Vault Login before HomePage */}
        <Route path="/" element={<VaultLogin />} />

        {/* Outer Gate: Requires valid vault_token cookie before loading ANY site page */}
        <Route element={<VaultAuthPage />}>
          <Route path="/home" element={<HomePage />} />
          <Route path="/red_string" element={<Scroll />} />
          <Route path="/surprise" element={<CountdownTimer />} />
          <Route path="/puzzle" element={<LoginPagev1 />} />

          {/* Inner Gate: Requires second puzzle password (auth_token) for /present */}
          <Route element={<AuthPage />}>
            <Route path="/present" element={<Present />} />
          </Route>
        </Route>

        {/* Catch-all redirects unknown hashes back to VaultLogin */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;