import Head from 'next/head';
import Script from 'next/script';

export default function Dashboard() {
  return (
    <>
      <Head>
        <title>Dashboard • StudySync</title>
      </Head>
      <main className="container">
        <div className="navbar" style={{ paddingTop: '14px' }}>
          <div style={{ display: 'flex', gap: '18px', alignItems: 'center', flexWrap: 'wrap' }}>
            <span className="brand">StudySync Store</span>
            <div className="nav-links">
              <a href="#my-notes">Notes</a>
              <a href="#ai-summary">Summaries</a>
              <a href="#ai-quiz">Quizzes</a>
              <a href="#study-groups">Groups</a>
              <a href="#assistant">Assistant</a>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <button className="btn-secondary" id="notifyBtn">Notifications</button>
            <button className="btn-ghost" id="logoutBtn">Logout</button>
          </div>
        </div>
        <section className="dashboard-hero hero-grid">
          <div className="hero-copy glass-card" style={{ padding: '36px' }}>
            <div className="badge-pill">AI Learning Marketplace</div>
            <h1>Study smarter with AI-powered learning bundles</h1>
            <p className="subtitle">Turn your notes into structured summaries, practice quizzes, and study plans — all in one polished digital storefront.</p>
            <div className="hero-action-row">
              <button className="btn-primary">Explore Summaries</button>
              <button className="btn-secondary">Build a Quiz</button>
            </div>
            <div className="hero-highlights">
              <div className="feature-pill">Fast note upload</div>
              <div className="feature-pill">Real AI summaries</div>
              <div className="feature-pill">Quiz-ready flashcards</div>
            </div>
          </div>
          <aside className="hero-card glass-card" style={{ padding: '28px' }}>
            <h3>Top study collections</h3>
            <div className="product-card-grid">
              <div className="product-card">
                <h4 className="card-title">AI Summary Pack</h4>
                <p className="card-meta">Instant study guides and revision notes from your uploads.</p>
              </div>
              <div className="product-card">
                <h4 className="card-title">Quiz Builder</h4>
                <p className="card-meta">Auto-generated practice quizzes with answer keys.</p>
              </div>
              <div className="product-card">
                <h4 className="card-title">Study Planner</h4>
                <p className="card-meta">Personalized study plans based on your classes and goals.</p>
              </div>
            </div>
          </aside>
        </section>
        <div className="dashboard-shell">
          <aside className="glass-card menu-panel">
            <div className="section-head">
              <h3>StudySync Catalog</h3>
              <p className="subtitle">Browse workspaces, tools, and learning categories.</p>
            </div>
            <nav className="menu-list">
              {['Dashboard', 'My Notes', 'AI Summary', 'AI Quiz', 'Study Groups', 'Marketplace', 'Progress', 'Motivation', 'AI Assistant', 'Profile', 'Settings'].map((item) => (
                <a key={item} href={`#${item.toLowerCase().replace(/ /g, '-')}`}>{item}</a>
              ))}
            </nav>
            <div className="menu-footer">
              <div className="menu-card">
                <strong>Featured</strong>
                <p>Use AI tools to accelerate your revision and maintain consistency.</p>
              </div>
            </div>
          </aside>
          <div className="dashboard-main">
            <section className="glass-card storefront-panel">
              <div className="page-section-title"><h2>Marketplace overview</h2></div>
              <div className="grid-3 stats-preview">
                <div className="stat-card"><h3>Study Hours</h3><strong id="statHours">12</strong></div>
                <div className="stat-card"><h3>Notes Uploaded</h3><strong id="statNotes">8</strong></div>
                <div className="stat-card"><h3>Quizzes Taken</h3><strong id="statQuizzes">5</strong></div>
              </div>
            </section>
            <section id="my-notes" className="glass-card" style={{ padding: '32px' }}>
              <div className="page-section-title"><h2>My Notes</h2></div>
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '22px' }}>
                <input id="noteSearch" type="search" placeholder="Search notes" style={{ flex: '1 1 240px' }} />
                <button className="btn-primary" id="uploadNoteBtn">Upload Note</button>
              </div>
              <div id="notesGrid" className="card-grid"></div>
            </section>
            <section id="ai-summary" className="ai-card">
              <div className="page-section-title"><h2>AI Summary Generator</h2></div>
              <div className="ai-input-panel">
                <div className="ai-input-header">
                  <div className="ai-dropzone">
                    <strong>Paste notes or lecture text</strong> here for instant AI summarization.
                  </div>
                  <div className="ai-badge">Smart summary mode</div>
                </div>
                <textarea id="summaryInput" placeholder="Paste notes, lecture text, or upload a file to summarize..."></textarea>
                <div className="ai-input-footer">
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <button className="btn-secondary" id="summarySelectNoteBtn">Upload / Select Note</button>
                    <span id="selectedNoteLabel" style={{ color: 'var(--muted)', fontSize: '0.95rem' }}></span>
                  </div>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <select id="summaryOption" style={{ width: '220px' }}>
                      <option value="short">Short Summary</option>
                      <option value="detailed">Detailed Summary</option>
                      <option value="key-concepts">Key Concepts</option>
                    </select>
                    <button className="btn-primary" id="generateSummaryBtn">Generate Summary</button>
                  </div>
                </div>
              </div>
              <div id="summaryResult" style={{ marginTop: '24px' }}></div>
            </section>
            <section id="ai-quiz" className="glass-card" style={{ padding: '32px' }}>
              <div className="page-section-title"><h2>AI Quiz Generator</h2></div>
              <div className="grid-2">
                <input id="quizTopic" type="text" placeholder="Topic or chapter name" />
                <select id="quizDifficulty" defaultValue="Medium"><option>Easy</option><option>Medium</option><option>Hard</option></select>
              </div>
              <button className="btn-primary" id="generateQuizBtn" style={{ marginTop: '18px' }}>Create Quiz</button>
              <div id="quizResult" style={{ marginTop: '24px' }}></div>
            </section>
            <section id="study-groups" className="glass-card" style={{ padding: '32px' }}>
              <div className="page-section-title"><h2>Study Groups</h2></div>
              <div className="grid-2">
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border)' }}>
                  <h3 style={{ marginTop: 0, marginBottom: '16px', fontSize: '1.1rem' }}>Create a Group</h3>
                  <div style={{ display: 'grid', gap: '12px' }}>
                    <input id="groupName" type="text" placeholder="Group name" style={{ padding: '12px', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(15, 23, 42, 0.6)', color: 'var(--text)' }} />
                    <input id="groupDescription" type="text" placeholder="Topic or goal" style={{ padding: '12px', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(15, 23, 42, 0.6)', color: 'var(--text)' }} />
                    <button className="btn-primary" id="createGroupBtn">Create Group</button>
                  </div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border)' }}>
                  <h3 style={{ marginTop: 0, marginBottom: '16px', fontSize: '1.1rem' }}>Join a Group</h3>
                  <div style={{ display: 'grid', gap: '12px' }}>
                    <input id="joinGroupCode" type="text" placeholder="Enter shareable code (e.g. A1B2C3)" style={{ padding: '12px', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(15, 23, 42, 0.6)', color: 'var(--text)' }} />
                    <button className="btn-secondary" id="joinGroupBtn">Join Group</button>
                  </div>
                </div>
              </div>
              <div id="groupList" className="card-grid" style={{ marginTop: '24px' }}></div>
            </section>
            <section id="marketplace" className="glass-card" style={{ padding: '32px' }}>
              <div className="page-section-title"><h2>Campus Marketplace</h2></div>
              <p className="subtitle" style={{ marginBottom: '24px' }}>Buy, sell, or share notes, projects, PPTs, and books with your campus peers.</p>
              
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border)', marginBottom: '24px' }}>
                <h3 style={{ marginTop: 0, marginBottom: '16px', fontSize: '1.1rem' }}>Post a Material</h3>
                <div className="grid-3" style={{ gap: '12px' }}>
                  <input id="marketTitle" type="text" placeholder="Item Title (e.g. Physics Project)" style={{ padding: '12px', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(15, 23, 42, 0.6)', color: 'var(--text)' }} />
                  <select id="marketType" style={{ padding: '12px', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(15, 23, 42, 0.6)', color: 'var(--text)' }}>
                    <option value="Notes">Notes</option>
                    <option value="Project">Project with Report</option>
                    <option value="PPT">PPT / Presentation</option>
                    <option value="Book">Textbook</option>
                    <option value="Other">Other Material</option>
                  </select>
                  <input id="marketPrice" type="number" placeholder="Price ($ or 0 for free)" style={{ padding: '12px', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(15, 23, 42, 0.6)', color: 'var(--text)' }} />
                </div>
                <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                  <input id="marketDesc" type="text" placeholder="Brief description of the material..." style={{ flex: 1, padding: '12px', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(15, 23, 42, 0.6)', color: 'var(--text)' }} />
                  <button className="btn-primary" id="createListingBtn">Post Item</button>
                </div>
              </div>
              <div id="marketplaceList" className="card-grid" style={{ display: 'grid', gap: '16px', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}></div>
            </section>
            <section id="progress" className="glass-card" style={{ padding: '32px' }}>
              <div className="page-section-title"><h2>Progress Tracker</h2></div>
              
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border)', marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                  <div>
                    <h3 style={{ marginTop: 0, marginBottom: '8px', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px' }}><span className="ai-badge" style={{ padding: '4px 10px', fontSize: '0.8rem' }}>AI Powered</span> Focus Monitor</h3>
                    <p className="subtitle" style={{ margin: 0, fontSize: '0.9rem' }}>Use your webcam to detect presence, phone usage, and track attentiveness during study sessions.</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <label className="switch"><input type="checkbox" id="focusToggle" /><span className="slider"></span></label>
                    <strong>Enable Camera</strong>
                  </div>
                </div>
                <div id="focusSettings" style={{ display: 'none', marginTop: '20px', paddingTop: '20px', borderTop: '1px solid var(--border)', gap: '16px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1, minWidth: '200px' }}>
                    <label className="subtitle" style={{ fontSize: '0.85rem' }}>Sensitivity (Warning Threshold)</label>
                    <select id="focusSensitivity" style={{ padding: '10px', borderRadius: '10px' }} defaultValue="medium"><option value="low">Low (Relaxed tracking)</option><option value="medium">Medium (Standard tracking)</option><option value="high">High (Strict focus required)</option></select>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1, minWidth: '200px' }}>
                    <label className="subtitle" style={{ fontSize: '0.85rem' }}>Alarm Sound</label>
                    <select id="focusAlarmSound" style={{ padding: '10px', borderRadius: '10px' }} defaultValue="digital"><option value="digital">Digital Beep</option><option value="siren">Warning Siren</option><option value="sine">Gentle Tone</option></select>
                  </div>
                </div>
              </div>

              <div className="study-timer" style={{ display: 'grid', gap: '14px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                  <strong>Study timer:</strong>
                  <span id="timerDisplay" style={{ minWidth: '90px' }}>00:00:00</span>
                  <button className="btn-secondary" id="startTimerBtn">Start</button>
                  <button className="btn-secondary" id="stopTimerBtn">Pause</button>
                  <button className="btn-primary" id="logSessionBtn">Log Session</button>
                </div>
                <p className="subtitle">Start the timer while studying and log your session for progress tracking.</p>
              </div>
              <div className="grid-3">
                <div className="progress-card"><h3>Weekly progress</h3><p className="subtitle">Stay on track with your study routine.</p></div>
                <div className="progress-card"><h3>Achievements</h3><p className="subtitle">Earn badges for consistency and collaboration.</p></div>
                <div className="progress-card" id="focusStatsCard" style={{ display: 'none' }}>
                  <h3>Session Focus</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span className="subtitle">Focus Rate</span><strong id="statFocusRate" style={{ color: 'var(--secondary)' }}>100%</strong></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span className="subtitle">Distractions</span><strong id="statDistractions">0</strong></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span className="subtitle">Break Time</span><strong id="statBreakTime">0m 0s</strong></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span className="subtitle">Productive</span><strong id="statProductive" style={{ color: 'var(--primary-light)' }}>0m 0s</strong></div>
                  </div>
                </div>
              </div>
            </section>
            <section id="motivation" className="glass-card" style={{ padding: '32px' }}>
              <div className="page-section-title"><h2>Motivation Station</h2></div>
              <p className="subtitle" style={{ marginBottom: '24px' }}>Need a boost? Watch these hand-picked motivational videos to get into the study zone and stay disciplined.</p>
              <div className="grid-3" style={{ gap: '20px' }}>
                <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border)', aspectRatio: '16/9' }}>
                  <iframe width="100%" height="100%" src="https://www.youtube.com/embed/26U_seo0a1g" title="Study Motivation" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                </div>
                <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border)', aspectRatio: '16/9' }}>
                  <iframe width="100%" height="100%" src="https://www.youtube.com/embed/vH0iPq3Yw48" title="Discipline Motivation" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                </div>
                <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border)', aspectRatio: '16/9' }}>
                  <iframe width="100%" height="100%" src="https://www.youtube.com/embed/tbnzAVRZ9Xc" title="No Excuses Motivation" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                </div>
              </div>
            </section>
            <section id="assistant" className="ai-assistant-card">
              <div className="page-section-title"><h2>AI Study Assistant</h2></div>
              <div className="ai-input-panel">
                <textarea id="assistantQuestion" placeholder="Ask a study question or request a plan..."></textarea>
                <div className="ai-assistant-footer">
                  <span className="ai-badge">Need help with exam prep, notes, or planning?</span>
                  <button className="btn-secondary" id="assistantAskBtn">Ask StudySync</button>
                </div>
              </div>
              <div id="assistantReply" style={{ marginTop: '24px' }}></div>
            </section>
            <section id="profile" className="glass-card" style={{ padding: '32px' }}>
              <div className="page-section-title"><h2>Profile Details</h2></div>
              <div className="grid-2">
                <div className="profile-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                    <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 'bold', color: 'white' }} id="profileAvatar">S</div>
                    <div>
                      <h3 id="profileName" style={{ margin: '0 0 4px 0' }}>Student Name</h3>
                      <p id="profileEmail" className="subtitle" style={{ margin: 0 }}>email@example.com</p>
                    </div>
                  </div>
                  <div style={{ display: 'grid', gap: '12px', marginTop: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span className="subtitle">College:</span>
                      <strong id="profileCollege">Not set</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span className="subtitle">Semester:</span>
                      <strong id="profileSemester">Not set</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span className="subtitle">Joined:</span>
                      <strong id="profileJoined">Unknown</strong>
                    </div>
                  </div>
                </div>
                
                <div className="profile-card">
                  <h3 style={{ marginBottom: '16px' }}>Gamification &amp; Stats</h3>
                  <div className="grid-2" style={{ gap: '12px' }}>
                    <div className="stat-card" style={{ minHeight: 'auto', padding: '16px' }}>
                      <span className="subtitle">XP</span>
                      <h3 id="profileXp" style={{ margin: '8px 0 0 0', color: 'var(--ai-light)' }}>0</h3>
                    </div>
                    <div className="stat-card" style={{ minHeight: 'auto', padding: '16px' }}>
                      <span className="subtitle">Streak</span>
                      <h3 id="profileStreak" style={{ margin: '8px 0 0 0', color: 'var(--secondary-light)' }}>0 Days</h3>
                    </div>
                  </div>
                  <div style={{ marginTop: '20px' }}>
                    <p className="subtitle" style={{ marginBottom: '8px' }}>Badges:</p>
                    <div id="profileBadges" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <span className="badge-pill">Consistent Student</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="profile-card" style={{ marginTop: '24px' }}>
                <h3 style={{ marginBottom: '16px' }}>Edit Profile</h3>
                <div className="grid-3" style={{ alignItems: 'end' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label htmlFor="editName" className="subtitle" style={{ fontSize: '0.9rem' }}>Full Name</label>
                    <input id="editName" type="text" placeholder="Full Name" style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(15, 23, 42, 0.6)', color: 'var(--text)' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label htmlFor="editCollege" className="subtitle" style={{ fontSize: '0.9rem' }}>College</label>
                    <input id="editCollege" type="text" placeholder="College Name" style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(15, 23, 42, 0.6)', color: 'var(--text)' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label htmlFor="editSemester" className="subtitle" style={{ fontSize: '0.9rem' }}>Semester</label>
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <input id="editSemester" type="text" placeholder="e.g. 5th" style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(15, 23, 42, 0.6)', color: 'var(--text)' }} />
                      <button className="btn-primary" id="updateProfileBtn" style={{ padding: '12px 24px', whiteSpace: 'nowrap' }}>Save</button>
                    </div>
                  </div>
                </div>
                <div id="profileUpdateMsg" style={{ marginTop: '16px' }}></div>
              </div>
            </section>
          </div>
        </div>
        
        {/* Achievement Modal Overlay */}
        <div id="achievementModal" className="modal-overlay">
          <div className="achievement-modal">
            <div className="achievement-icon">🔥</div>
            <h2 style={{ color: 'var(--secondary-light)', marginBottom: '8px' }}>Streak Milestone!</h2>
            <p className="subtitle" id="achievementText" style={{ marginBottom: '24px' }}>You've hit a new study streak.</p>
            <button className="btn-primary" id="closeAchievementBtn" style={{ width: '100%' }}>Awesome!</button>
          </div>
        </div>

        {/* Chat Modal Overlay */}
        <div id="chatModal" className="modal-overlay">
          <div className="achievement-modal" style={{ maxWidth: '600px', width: '100%', padding: '24px', display: 'flex', flexDirection: 'column', height: '80vh' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h2 id="chatGroupName" style={{ margin: 0, color: 'var(--text)' }}>Group Chat</h2>
              <button className="btn-ghost" id="closeChatBtn" style={{ padding: '8px' }}>✕</button>
            </div>
            <div id="chatMessages" style={{ flex: 1, overflowY: 'auto', background: 'rgba(15, 23, 42, 0.4)', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px', border: '1px solid var(--border)', textAlign: 'left' }}>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <input id="chatInput" type="text" placeholder="Type a message to the group..." style={{ flex: 1, padding: '12px', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(15, 23, 42, 0.6)', color: 'var(--text)' }} />
              <button className="btn-primary" id="sendMessageBtn">Send</button>
            </div>
          </div>
        </div>

        {/* Webcam PiP */}
        <div id="webcamPip" className="webcam-pip">
          <video id="webcamVideo" autoPlay playsInline muted></video>
          <div className="pip-label">AI Focus Tracking Active</div>
        </div>

        {/* Focus Alert Overlay */}
        <div id="focusAlertOverlay" className="focus-alert-overlay">
          <div className="achievement-modal" style={{ borderColor: 'var(--error)' }}>
            <div className="achievement-icon">🚨</div>
            <h2 style={{ color: 'var(--error)', marginBottom: '12px' }}>Stay Focused!</h2>
            <p className="subtitle" style={{ marginBottom: '24px' }}>Our AI detected that you are away or distracted. Please return to your study session!</p>
            <button className="btn-primary" id="dismissAlarmBtn" style={{ width: '100%', background: 'var(--error)' }}>I'm Back</button>
          </div>
        </div>
      </main>
      <Script src="/scripts/dashboard.js" strategy="afterInteractive" />
    </>
  );
}
