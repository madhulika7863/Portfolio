export default function Education() {
  const achievements = [
    {
      title: 'Getting Started with Artificial Intelligence',
      issuer: 'IBM SkillsBuild',
      date: 'July 7, 2025',
      desc: 'Foundation course on artificial intelligence architectures, neural networks, and model types.'
    },
    {
      title: 'Web Development Fundamentals',
      issuer: 'IBM SkillsBuild',
      date: 'July 20, 2025',
      desc: 'Verified understanding of responsive layout grids, DOM elements scripting, and backend integrations.'
    },
    {
      title: 'Secured 2nd Position in "Arunoday"',
      issuer: 'College Literature Event (1st Year)',
      date: 'Academic Year 1',
      desc: 'Awarded for excellence in creative expression, communication structure, and critical thinking.'
    }
  ];

  return (
    <section id="education" className="education-section section">
      <div className="section-header">
        <h2 className="section-title"><span className="gradient-text">Education & Achievements</span></h2>
        <div className="section-subtitle">Academic foundations and verified engineering credentials</div>
      </div>

      <div className="education-grid">
        <div className="education-academic-col">
          <div className="premium-card academic-card">
            <div className="academic-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"></path>
              </svg>
            </div>

            <h3 className="academic-degree">Bachelor of Technology</h3>
            <span className="academic-major">Computer Science & Engineering</span>

            <div className="academic-institution">
              Madan Mohan Malaviya University of Technology, Gorakhpur
            </div>

            <div className="academic-meta-row">
              <div className="meta-badge timeline">
                <span className="meta-badge-dot"></span>
                Sept 2023 - Sept 2027
              </div>
              <div className="meta-badge score">
                GPA: 7.74 / 10.0
              </div>
              <div className="meta-badge status">
                Final Year Student
              </div>
            </div>
          </div>

          <div className="premium-card responsibility-card">
            <h3 className="responsibility-title">Position of Responsibility</h3>
            <div className="responsibility-role-header">
              <h4 className="responsibility-role">Event Coordinator</h4>
              <span className="responsibility-org">UIC Under IIC</span>
            </div>
            <p className="responsibility-desc">
              Successfully organized and coordinated the <strong>"Innowizion Fest"</strong> at UIC, managing logistics, registrations, and execution workflows for a campus-level tech event with <strong>500+ attendees</strong>. Developed strong collaboration, team-leadership, and operational planning skillsets.
            </p>
          </div>
        </div>

        <div className="education-achievements-col">
          <h3 className="column-section-title">Certifications & Awards</h3>

          <div className="achievements-list">
            {achievements.map((ach, index) => (
              <div key={index} className="premium-card achievement-card">
                <div className="achievement-icon-box">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="7"></circle>
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                  </svg>
                </div>

                <div className="achievement-details">
                  <div className="achievement-header">
                    <h4 className="achievement-title">{ach.title}</h4>
                    <span className="achievement-date">{ach.date}</span>
                  </div>
                  <span className="achievement-issuer">{ach.issuer}</span>
                  <p className="achievement-desc">{ach.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .education-section {
          padding-top: 100px;
          padding-bottom: 100px;
        }

        .education-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          align-items: flex-start;
        }

        .education-academic-col {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .academic-card {
          padding: 40px 30px;
          border-left: 4px solid var(--accent-primary);
        }

        .academic-icon {
          width: 54px;
          height: 54px;
          border-radius: 12px;
          background: rgba(139, 92, 246, 0.1);
          color: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
          box-shadow: 0 0 15px rgba(139, 92, 246, 0.1);
        }

        .academic-degree {
          font-size: 1.6rem;
          font-weight: 800;
          color: var(--text-main);
          margin-bottom: 4px;
        }

        .academic-major {
          font-size: 1.05rem;
          color: var(--accent-secondary);
          font-weight: 600;
          margin-bottom: 15px;
          display: inline-block;
        }

        .academic-institution {
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-bottom: 25px;
        }

        .academic-meta-row {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .meta-badge {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 0.82rem;
          font-weight: 500;
          color: var(--text-muted);
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .meta-badge-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: var(--accent-primary);
        }

        .meta-badge.score {
          border-color: var(--border-cyan-glow);
          color: var(--accent-secondary);
          font-weight: 700;
        }

        .responsibility-card {
          border-left: 4px solid var(--border-color);
        }

        .responsibility-card:hover {
          border-left-color: var(--accent-secondary);
        }

        .responsibility-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 15px;
          text-transform: uppercase;
          letter-spacing: 0.03em;
        }

        .responsibility-role-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 12px;
        }

        .responsibility-role {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-secondary);
        }

        .responsibility-org {
          font-size: 0.82rem;
          color: var(--accent-primary);
          font-weight: 600;
        }

        .responsibility-desc {
          font-size: 0.92rem;
          line-height: 1.6;
          color: var(--text-muted);
        }

        .responsibility-desc strong {
          color: var(--text-main);
        }

        .column-section-title {
          font-size: 1.3rem;
          font-weight: 800;
          color: var(--text-main);
          margin-bottom: 24px;
        }

        .achievements-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .achievement-card {
          display: flex;
          gap: 20px;
          align-items: flex-start;
          padding: 24px;
        }

        .achievement-icon-box {
          width: 38px;
          height: 38px;
          border-radius: 8px;
          background: rgba(0, 245, 255, 0.08);
          border: 1px solid rgba(0, 245, 255, 0.15);
          color: var(--accent-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .achievement-details {
          display: flex;
          flex-direction: column;
          width: 100%;
        }

        .achievement-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 4px;
        }

        .achievement-title {
          font-size: 0.98rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .achievement-date {
          font-size: 0.75rem;
          color: var(--text-dim);
        }

        .achievement-issuer {
          font-size: 0.8rem;
          color: var(--accent-primary);
          font-weight: 600;
          margin-bottom: 10px;
          display: inline-block;
        }

        .achievement-desc {
          font-size: 0.88rem;
          line-height: 1.5;
          color: var(--text-muted);
        }

        @media (max-width: 991px) {
          .education-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }
      `}</style>
    </section>
  );
}
