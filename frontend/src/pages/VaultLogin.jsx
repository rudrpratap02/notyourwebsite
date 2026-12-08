import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import blurredBg from '../assets/blurred-preview.png';

export default function VaultLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // If the visitor already has a valid vault_token cookie, skip straight to HomePage
  useEffect(() => {
    fetch('/api/vault-me')
      .then((res) => {
        if (res.ok) navigate('/home', { replace: true });
      })
      .catch(() => {});
  }, [navigate]);

  async function handleUnlock(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/vault-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: password.trim() })
      });

      if (res.ok) {
        navigate('/home', { replace: true });
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error || 'Incorrect Password');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100%',
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${blurredBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem'
      }}
    >
      <form
        onSubmit={handleUnlock}
        style={{
          background: 'rgba(18, 18, 24, 0.72)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '16px',
          padding: '2rem',
          width: '100%',
          maxWidth: '380px',
          textAlign: 'center',
          color: '#fff',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)'
        }}
      >
        <h2 style={{ marginBottom: '0.5rem', fontSize: '1.4rem' }}>Private Access</h2>
        <p style={{ marginBottom: '1.25rem', fontSize: '0.9rem', opacity: 0.85 }}>
          Enter the access password to enter
        </p>

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value.toUpperCase())}
          placeholder="Enter password"
          required
          style={{
            width: '100%',
            padding: '0.75rem 1rem',
            borderRadius: '8px',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            background: 'rgba(0, 0, 0, 0.45)',
            color: '#fff',
            marginBottom: '1rem',
            outline: 'none'
          }}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: '0.75rem',
            borderRadius: '8px',
            border: 'none',
            background: '#ffffff',
            color: '#111111',
            fontWeight: '600',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Verifying...' : 'Enter'}
        </button>

        {error && (
          <p style={{ color: '#ff8a8a', marginTop: '0.85rem', fontSize: '0.9rem' }}>
            {error}
          </p>
        )}
      </form>
    </div>
  );
}