import Head from 'next/head';
import { useState } from 'react';
import { useRouter } from 'next/router';

export default function Register() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [college, setCollege] = useState('');
  const [semester, setSemester] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setLoading(true);
    setMessage(null);
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: cleanEmail, college: college.trim(), semester: semester.trim(), password: cleanPassword })
      });
      const result = await response.json();
      if (response.ok) {
        window.localStorage.setItem('studySyncUser', JSON.stringify(result.user));
        router.push('/dashboard');
      } else {
        setMessage({ type: 'error', text: result.error || 'Registration failed' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Server error. Try again later.' });
    }
    setLoading(false);
  };

  return (
    <>
      <Head>
        <title>Register • StudySync</title>
      </Head>
      <main className="container">
        <section className="form-card glass-card">
          <div style={{ padding: '40px' }}>
            <span className="badge-pill">Join StudySync</span>
            <h1>Create your student account</h1>
            <p className="subtitle">Sign up and start generating summaries, quizzes, and collaborating with peers.</p>
            <label htmlFor="name">Full Name</label>
            <input id="name" type="text" placeholder="Aisha Khan" value={name} onChange={(e) => setName(e.target.value)} />
            <label htmlFor="email">Email</label>
            <input id="email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            <label htmlFor="college">College</label>
            <input id="college" type="text" placeholder="Institute of Technology" value={college} onChange={(e) => setCollege(e.target.value)} />
            <label htmlFor="semester">Semester</label>
            <input id="semester" type="text" placeholder="5th Semester" value={semester} onChange={(e) => setSemester(e.target.value)} />
            <label htmlFor="password">Password</label>
            <input id="password" type="password" placeholder="Choose a password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button className="btn-primary" type="button" onClick={handleRegister} disabled={loading}>
              {loading ? 'Registering...' : 'Register'}
            </button>
            <p className="subtitle" style={{ marginTop: '20px' }}>
              Already registered? <a href="/login" style={{ color: 'var(--secondary)' }}>Login here</a>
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
