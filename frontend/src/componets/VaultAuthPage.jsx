import { useState, useEffect, Suspense } from 'react';
import { Navigate, Outlet } from 'react-router-dom';

export default function VaultAuthPage() {
  const [status, setStatus] = useState('checking'); // 'checking' | 'authorized' | 'unauthorized'
  const [secretData, setSecretData] = useState(null);

  useEffect(() => {
    fetch('/api/vault-me')
      .then(async (res) => {
        if (res.ok) {
          const json = await res.json().catch(() => ({}));
          setSecretData(json.data || null);
          setStatus('authorized');
        } else {
          setStatus('unauthorized');
        }
      })
      .catch(() => setStatus('unauthorized'));
  }, []);

  if (status === 'checking') {
    return (
      <div style={{ minHeight: '100vh', background: '#0f0f14', color: '#fff', display: 'grid', placeItems: 'center' }}>
        <p>Checking access...</p>
      </div>
    );
  }

  if (status === 'unauthorized') {
    return <Navigate to="/" replace />;
  }

  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', background: '#0f0f14' }} />}>
      <Outlet context={{ secretData }} />
    </Suspense>
  );
}