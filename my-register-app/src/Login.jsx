import { useState } from 'react';
import { supabase } from './supabaseClient';
import './Auth.css';

function Login({ onSwitchToRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');
    setLoading(true);

    try {
      const { data, error: loginError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (loginError) throw loginError;

      setSuccessMessage('Login successful!');
      setEmail('');
      setPassword('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
      });
      if (error) throw error;
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Login page</h1>

        <div className="social-buttons">
          <button
            className="social-button google-button"
            onClick={handleGoogleLogin}
            type="button"
          >
            <svg viewBox="0 0 24 24" width="24" height="24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
          </button>

          <button className="social-button apple-button" type="button">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
              <path d="M17.05 13.5c-.02-2.85 2.34-4.22 2.45-4.3-1.34-1.95-3.43-2.22-4.17-2.25-1.77-.18-3.46 1.04-4.36 1.04-.91 0-2.28-1.02-3.75-1-1.93.03-3.71 1.12-4.7 2.84-2.01 3.47-.51 8.62 1.44 11.43.96 1.39 2.1 2.95 3.6 2.89 1.38-.05 1.9-.89 3.56-.89 1.66 0 2.14.89 3.6.85 1.48-.02 2.42-1.42 3.38-2.82.97-1.41 1.37-2.78 1.39-2.85-.03-.01-2.88-1.11-2.9-4.4z" />
              <path d="M12.03 5.38c.94-1.14 1.57-2.72 1.4-4.3-1.35.05-2.98.9-3.95 2.04-.88 1.02-1.65 2.64-1.47 4.2 1.51.12 3.05-.75 4.02-1.94z" />
            </svg>
          </button>
        </div>

        <div className="divider">OR</div>

        {error && <div className="error-message">{error}</div>}
        {successMessage && <div className="success-message">{successMessage}</div>}

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <a href="#" className="forgot-password">Forgot Password</a>

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Log in'}
          </button>
        </form>

        <div className="signup-prompt">
          Don't have an account?{' '}
          <button
            type="button"
            className="signup-link"
            onClick={onSwitchToRegister}
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;

