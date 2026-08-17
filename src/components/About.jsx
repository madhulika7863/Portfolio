export default function About() {
  const corePassions = [
    {
      title: 'Solving Programming Problems',
      desc: 'Formulating efficient algorithms and data structures using C++.',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>
      )
    },
    {
      title: 'Building Real-World Applications',
      desc: 'Developing full-stack web applications with modern frontend & backend frameworks.',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
          <line x1="8" y1="21" x2="16" y2="21"></line>
          <line x1="12" y1="17" x2="12" y2="21"></line>
        </svg>
      )
    },
    {
      title: 'Creating Clean & User-Friendly Interfaces',
      desc: 'Ensuring fluid layouts, responsive styling, and accessible component architectures.',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
          <line x1="9" y1="9" x2="9.01" y2="9"></line>
          <line x1="15" y1="9" x2="15.01" y2="9"></line>
        </svg>
      )
    }
  ];

  return (
    <section id="about" className="about-section section">
      <div className="section-header">
        <h2 className="section-title"><span className="gradient-text">About Me</span></h2>
        <div className="section-subtitle">Bridging Full Stack Architecture and Machine Intelligence</div>
      </div>

      <div className="about-grid">
        <div className="about-info">
          <p className="about-desc">
            I am a final-year Computer Science & Engineering student at <strong>Madan Mohan Malaviya University of Technology, Gorakhpur</strong>.
            I enjoy building full-stack web applications.
          </p>

          <div className="passions-list">
            {corePassions.map((passion, index) => (
              <div key={index} className="passion-item">
                <div className="passion-icon">{passion.icon}</div>
                <div className="passion-details">
                  <h3 className="passion-title">{passion.title}</h3>
                  <p className="passion-desc">{passion.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="about-profile">
          <div className="premium-card profile-card">
            <div className="profile-header">
              <div className="profile-avatar">MR</div>
              <div className="profile-meta">
                <h3 className="profile-name">Madhulika Rao</h3>
                <span className="profile-role">Full Stack & AI Dev Student</span>
              </div>
            </div>

            <div className="profile-divider"></div>

            <ul className="profile-details-list">
              <li>
                <span className="detail-label">Education</span>
                <span className="detail-value">B.Tech in CSE</span>
              </li>
              <li>
                <span className="detail-label">Institution</span>
                <span className="detail-value text-right">Madan Mohan Malaviya University of Technology, Gorakhpur</span>
              </li>
              <li>
                <span className="detail-label">Status</span>
                <span className="detail-value highlight-status">Final Year (Grad. 2027)</span>
              </li>
              <li>
                <span className="detail-label">Academic Score</span>
                <span className="detail-value text-cyan font-bold">GPA: 7.74 / 10.0</span>
              </li>
              <li>
                <span className="detail-label">Location</span>
                <span className="detail-value">Gorakhpur, India</span>
              </li>
            </ul>

            <div className="profile-actions">
              <div className="quick-badge">
                <span className="badge-bullet"></span> MERN Stack Expert
              </div>
              <div className="quick-badge">
                <span className="badge-bullet secondary"></span> GenAI Specialist
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-section {
          padding-top: 100px;
          padding-bottom: 100px;
        }

        .section-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .section-title {
          font-size: 2.5rem;
          margin-bottom: 10px;
        }

        .section-subtitle {
          color: var(--text-muted);
          font-size: 1.1rem;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 60px;
          align-items: flex-start;
        }

        .about-info {
          display: flex;
          flex-direction: column;
        }

        .about-desc {
          font-size: 1.15rem;
          line-height: 1.7;
          color: var(--text-secondary);
          margin-bottom: 40px;
        }

        .about-desc strong {
          color: var(--accent-secondary);
          font-weight: 600;
        }

        .passions-list {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .passion-item {
          display: flex;
          gap: 20px;
          align-items: flex-start;
        }

        .passion-icon {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          background: rgba(139, 92, 246, 0.1);
          border: 1px solid rgba(139, 92, 246, 0.2);
          color: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 0 10px rgba(139, 92, 246, 0.05);
        }

        .passion-title {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 4px;
        }

        .passion-desc {
          font-size: 0.92rem;
          color: var(--text-muted);
          line-height: 1.5;
        }

        .profile-card {
          width: 100%;
        }

        .profile-header {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .profile-avatar {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          background: var(--accent-gradient);
          color: var(--bg-deep);
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.2rem;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 15px rgba(0, 245, 255, 0.2);
        }

        .profile-name {
          font-size: 1.15rem;
          font-weight: 700;
          margin-bottom: 2px;
        }

        .profile-role {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .profile-divider {
          height: 1px;
          background: var(--border-color);
          margin: 20px 0;
        }

        .profile-details-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .profile-details-list li {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          line-height: 1.4;
        }

        .detail-label {
          color: var(--text-muted);
        }

        .detail-value {
          color: var(--text-main);
          font-weight: 500;
        }

        .text-right {
          text-align: right;
          max-width: 60%;
        }

        .highlight-status {
          background: rgba(139, 92, 246, 0.1);
          color: #a78bfa;
          padding: 2px 8px;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 600;
          border: 1px solid rgba(139, 92, 246, 0.2);
        }

        .font-bold {
          font-weight: 700;
        }

        .profile-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 25px;
        }

        .quick-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(255,255,255,0.03);
          border: 1px solid var(--border-color);
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.78rem;
          color: var(--text-secondary);
        }

        .badge-bullet {
          width: 6px;
          height: 6px;
          background-color: var(--accent-primary);
          border-radius: 50%;
        }

        .badge-bullet.secondary {
          background-color: var(--accent-secondary);
        }

        @media (max-width: 991px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }
      `}</style>
    </section>
  );
}
