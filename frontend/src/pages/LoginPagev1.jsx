import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import hint from "../assets/hint.png";

function LoginPagev1() {
  const [password, setPassword] = useState(''); // Stores the password typed by the user
  const [error, setError] = useState('');       // Stores error text if the password is wrong
  const [loading, setLoading] = useState(false); // Prevents double-submits while verifying
  const navigate = useNavigate();               // React Router hook to switch pages

  async function handleLogin(e) {
    e.preventDefault(); // Stops the browser from reloading the page on submit
    setError('');       // Clears old error messages
    setLoading(true);

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: password.trim() }) // .trim() avoids accidental trailing spaces
      });

      if (res.ok) {
        // Password matched and cookie was set — move to the next page
        navigate('/present'); // Make sure /present is inside <Route element={<AuthPage />}> in App.jsx
      } else {
        // Safely parse JSON error without crashing if server returns HTML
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
    <div className='login'>
      <div className='hint-space'>
        <div className="hints">
          <h1>1. What do you call me?</h1>
          <h1>2. What do I call you?</h1>
          <h1>3. What's the one song i told you about?</h1>
          <h1>4. What's a word only we know?</h1>
          <h1>5. What's our fav song?</h1>
        </div>
        <div>
          <img src={hint} alt="Password hints" />
        </div>
      </div>

      <div className='instruction font-serif justify-self-center-safe'>
        write all the answers (in all caps) in alphabetical order with '-' in between
      </div>

      <div className='password'>
        <form onSubmit={handleLogin}>
          <input
            className='pass'
            type="text"
            autoCapitalize="characters"
            value={password}
            onChange={(e) => setPassword(e.target.value.toUpperCase())} // Forces uppercase on both desktop & mobile
            placeholder="Enter password"
            required
          />
          <button className="pass-btn" type="submit" disabled={loading}>
            {loading ? 'Checking...' : 'Unlock'}
          </button>
        </form>

        {/* Only renders if an error message exists */}
        {error && <p>{error}</p>}
      </div>
    </div>
  );
}

export default LoginPagev1;