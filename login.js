import Head from 'next/head';
import { useState } from 'react';
import { useRouter } from 'next/router';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    setMessage(null);
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail, password: cleanPassword })
      });
      const result = await response.json();
      if (response.ok) {
        window.localStorage.setItem('studySyncUser', JSON.stringify(result.user));
        router.push('/dashboard');
      } else {
        setMessage({ type: 'error', text: result.error || 'Login failed' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Server error. Try again later.' });
    }
    setLoading(false);
  };

  return (
    <>
      <Head>
        <title>Login • StudySync</title>
      </Head>
      <main className="container">
        <section className="form-card glass-card">
          <div style={{ padding: '40px' }}>
            <span className="badge-pill">Welcome Back</span>
            <h1>Sign in to StudySync</h1>
            <p className="subtitle">Enter your email and password to access your personalized study dashboard.</p>
            <div className="alert">Please login with a registered account or create one first using the Register page.</div>
            <label htmlFor="email">Email</label>
            <input id="email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            <label htmlFor="password">Password</label>
            <input id="password" type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button className="btn-primary" type="button" onClick={handleLogin} disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
            <p className="subtitle" style={{ marginTop: '20px' }}>
              New to StudySync? <a href="/register" style={{ color: 'var(--secondary)' }}>Create an account</a>
            </p>
            {message && (
              <div className="alert" style={{ background: message.type === 'error' ? 'rgba(220, 38, 38, 0.16)' : 'rgba(22, 163, 74, 0.16)', color: message.type === 'error' ? '#fecaca' : '#a5f3fc' }}>
                {message.text}
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
