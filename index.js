import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>StudySync • AI Study Platform</title>
        <meta name="description" content="StudySync is a modern AI-powered collaborative learning platform for students." />
      </Head>
      <main>
        <section className="container">
          <nav className="navbar">
            <div>
              <span className="badge-pill">StudySync</span>
            </div>
            <div className="nav-links">
              <a href="#features">Features</a>
              <a href="#work">How It Works</a>
              <a href="#benefits">Benefits</a>
              <a href="#testimonials">Testimonials</a>
              <a className="btn-ghost" href="/login">Login</a>
            </div>
          </nav>
          <div className="hero-grid">
            <div className="hero-panel glass-card">
              <div className="page-header">
                <p className="badge-pill">AI-Powered Study Companion</p>
                <h1>Learn Smarter with AI</h1>
                <p className="subtitle">Upload notes, generate summaries, create quizzes, collaborate with classmates, and improve your learning experience.</p>
              </div>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <a className="btn-primary" href="/register">Get Started</a>
                <a className="btn-secondary" href="#features">Explore Features</a>
              </div>
              <div style={{ marginTop: '32px' }}>
                <div className="stat-card" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '14px' }}>
                  <div>
                    <strong>12K+</strong>
                    <p className="subtitle">Active learners</p>
                  </div>
                  <div>
                    <strong>2.8K</strong>
                    <p className="subtitle">AI summaries</p>
                  </div>
                  <div>
                    <strong>18</strong>
                    <p className="subtitle">Study groups</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="glass-card" style={{ padding: '28px', minHeight: '480px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ marginBottom: '24px' }}>
                  <div style={{ width: '180px', height: '180px', margin: '0 auto', borderRadius: '32px', background: 'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(16,185,129,0.16))' }} />
                </div>
                <h3>Collaborative AI dashboard</h3>
                <p className="subtitle">A premium study workspace for notes, quizzes, chat, and performance tracking.</p>
              </div>
            </div>
          </div>
        </section>
        <section id="features" className="container">
          <div className="page-section-title"><h2>All-in-one learning toolkit</h2></div>
          <div className="card-grid">
            <div className="feature-card">
              <h3>Upload and Organize</h3>
              <p className="subtitle">Store PDFs, slides, documents, and images in smart folders with search and filters.</p>
            </div>
            <div className="feature-card">
              <h3>AI Summaries</h3>
              <p className="subtitle">Generate short summaries, key concepts, revision notes, and exam prep instantly.</p>
            </div>
            <div className="feature-card">
              <h3>Quiz Generator</h3>
              <p className="subtitle">Auto-create MCQs, True/False and fill-in quizzes with scoring and feedback.</p>
            </div>
            <div className="feature-card">
              <h3>Study Groups</h3>
              <p className="subtitle">Join or create groups, chat in real time, and share notes with classmates.</p>
            </div>
            <div className="feature-card">
              <h3>Progress Analytics</h3>
              <p className="subtitle">Track study hours, quiz performance, streaks and achievements.</p>
            </div>
            <div className="feature-card">
              <h3>AI Assistant</h3>
              <p className="subtitle">Ask questions, get explanations, study plans and learning recommendations.</p>
            </div>
          </div>
        </section>
        <section id="work" className="container">
          <div className="page-section-title"><h2>How it works</h2></div>
          <div className="card-grid">
            <div className="feature-card">
              <h3>1. Create your account</h3>
              <p className="subtitle">Sign up with your college profile and start building your study workspace.</p>
            </div>
            <div className="feature-card">
              <h3>2. Upload or import notes</h3>
              <p className="subtitle">Add PDFs, slides, docs and images from any subject to keep learning in one place.</p>
            </div>
            <div className="feature-card">
              <h3>3. Ask AI for help</h3>
              <p className="subtitle">Use the AI assistant to create summaries, quizzes, and clarifications instantly.</p>
            </div>
          </div>
        </section>
        <section id="benefits" className="container">
          <div className="page-section-title"><h2>Why students love StudySync</h2></div>
          <div className="grid-3">
            <div className="feature-card">
              <h3>Study smarter</h3>
              <p className="subtitle">Use AI-powered workflows to save time and focus on what matters.</p>
            </div>
            <div className="feature-card">
              <h3>Collaborate easily</h3>
              <p className="subtitle">Share notes, chat with peers, and stay connected during exam prep.</p>
            </div>
            <div className="feature-card">
              <h3>Track progress</h3>
              <p className="subtitle">Visual analytics, streaks and XP badges keep motivation high.</p>
            </div>
          </div>
        </section>
        <section id="testimonials" className="container">
          <div className="page-section-title"><h2>Testimonials</h2></div>
          <div className="card-grid">
            <div className="testimonial-card">
              <h3>"StudySync changed how I study."</h3>
              <p className="subtitle">"The AI summaries and quiz generator turned my notes into a revision pipeline."</p>
              <strong>Priya, Computer Engineering</strong>
            </div>
            <div className="testimonial-card">
              <h3>"I love the study groups."</h3>
              <p className="subtitle">"Collaborating with classmates and sharing resources feels seamless."</p>
              <strong>Ahmed, Data Science</strong>
            </div>
            <div className="testimonial-card">
              <h3>"A polished premium platform."</h3>
              <p className="subtitle">"The dashboard is clean and the AI assistant is helpful for exam prep."</p>
              <strong>Neha, Mechanical</strong>
            </div>
          </div>
        </section>
        <footer className="footer">
          <p>StudySync • AI-powered learning platform • Built for modern learners.</p>
        </footer>
      </main>
    </>
  );
}
