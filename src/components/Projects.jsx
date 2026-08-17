export default function Projects() {
  const projects = [
    {
      title: 'eBook Creator AI',
      subtitle: 'Full-Stack AI-Powered Writing Platform',
      desc: 'A premium, high-performance web application designed for autonomous book outline generation, structured draft writing, and dynamic drag-and-drop chapter reorganization.',
      tech: ['React 19', 'Node.js', 'Express.js', 'MongoDB', 'Gemini API', 'JWT', 'Tailwind CSS v4', '@dnd-kit'],
      features: [
        'Advanced Gemini prompt engineering for writing outlines and chapter drafts',
        'Secure authentication using JWT and bcryptjs hashing',
        'Interactive real-time side-by-side Markdown editor',
        'Drag-and-drop chapter restructuring using @dnd-kit',
        'Cover image upload pipelines (Multer) & PDF/Docx export scripts'
      ],
      demoLink: 'http://localhost:5178/',
      githubLink: 'https://github.com/madhulika7863/eBook',
      isNew: true
    },
    {
      title: 'ScholarsHub',
      subtitle: 'Education Platform with AI Chatbot',
      desc: 'A comprehensive full-stack MERN application providing educational pathways, contact management, and an intelligent chatbot for student support.',
      tech: ['React (Vite)', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Gemini API', 'REST APIs'],
      features: [
        'JWT-based user authentication with role-based authorization (Admin / User)',
        'Admin dashboard to manage student applications and contact requests',
        'Gemini API integration for automated chatbot interactions',
        'Modular component-based architecture for reactive UI loading'
      ],
      demoLink: 'https://scholars-hub-livid.vercel.app',
      githubLink: 'https://github.com/madhulika7863',
      isNew: false
    },
    {
      title: 'Intellie AI',
      subtitle: 'Autonomous AI Research Agent',
      desc: 'An intelligent AI agent platform built using reasoning loops (ReAct pattern) to execute autonomous web search research, parse documents, and compile structured reports.',
      tech: ['Python', 'LangChain', 'Gemini API', 'FastAPI', 'React.js', 'Tailwind CSS', 'ChromaDB'],
      features: [
        'Reasoning and acting (ReAct) loops for autonomous tool selection',
        'Web scraping and search tool bindings for real-time information retrieval',
        'Vector memory buffer using ChromaDB for persistent query contexts',
        'FastAPI backend communicating with a sleek glassmorphic React frontend'
      ],
      demoLink: '#', // Placeholder
      githubLink: 'https://github.com/madhulika7863',
      isNew: true
    },
    {
      title: 'Quiz App',
      subtitle: 'Interactive AI Quiz Platform',
      desc: 'A complete full-stack quiz platform featuring custom timing mechanisms, category selection dashboards, user score databases, and AI quiz builders.',
      tech: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Gemini API'],
      features: [
        'Timers and reactive quiz feedback tracking interfaces',
        'Leaderboard and dashboard panel tracking student performance metrics',
        'Dynamic AI quiz engine generating questions on demand based on subjects',
        'Secure endpoint access validation protocols'
      ],
      demoLink: '#', // Placeholder
      githubLink: 'https://github.com/madhulika7863',
      isNew: false
    }
  ];

  return (
    <section id="projects" className="projects-section section">
      <div className="section-header">
        <h2 className="section-title"><span className="gradient-text">Featured Projects</span></h2>
        <div className="section-subtitle">Real-world applications blending robust architecture and LLM operations</div>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="premium-card project-card">
            {project.isNew && (
              <span className="project-badge">Featured AI</span>
            )}
            
            <div className="project-content-wrapper">
              <h3 className="project-title">{project.title}</h3>
              <span className="project-subtitle">{project.subtitle}</span>
              <p className="project-desc">{project.desc}</p>
              
              <div className="project-tech-tags">
                {project.tech.map((t, idx) => (
                  <span key={idx} className="tech-tag">{t}</span>
                ))}
              </div>

              <div className="project-features-list">
                <h4 className="features-title">Core Features:</h4>
                <ul>
                  {project.features.map((feature, idx) => (
                    <li key={idx}>
                      <span className="bullet-check">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="project-actions">
                {project.demoLink !== '#' ? (
                  <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-card">
                    Live Demo
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </a>
                ) : (
                  <button className="btn btn-secondary btn-card disabled-btn" disabled>
                    Demo Comming Soon
                  </button>
                )}
                
                <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-card">
                  GitHub
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="projects-footer">
        <a 
          href="https://github.com/madhulika7863" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn btn-cyan btn-explore"
        >
          Explore All Projects on GitHub
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </a>
      </div>

      <style>{`
        .projects-section {
          padding-top: 100px;
          padding-bottom: 100px;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(540px, 1fr));
          gap: 40px;
          margin-bottom: 60px;
        }

        .project-card {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
          border-left: 4px solid var(--border-color);
        }

        .project-card:hover {
          border-left-color: var(--accent-secondary);
        }

        .project-badge {
          position: absolute;
          top: 20px;
          right: 20px;
          background: rgba(0, 245, 255, 0.1);
          border: 1px solid rgba(0, 245, 255, 0.2);
          color: var(--accent-secondary);
          padding: 4px 10px;
          border-radius: 12px;
          font-size: 0.72rem;
          font-weight: 700;
          font-family: var(--font-heading);
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .project-content-wrapper {
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .project-title {
          font-size: 1.5rem;
          font-weight: 800;
          margin-bottom: 4px;
          color: var(--text-main);
        }

        .project-subtitle {
          font-size: 0.9rem;
          color: var(--accent-primary);
          font-weight: 600;
          margin-bottom: 18px;
          display: inline-block;
        }

        .project-desc {
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--text-muted);
          margin-bottom: 24px;
        }

        .project-tech-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 24px;
        }

        .tech-tag {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 0.78rem;
          font-weight: 500;
          color: var(--text-secondary);
          transition: var(--transition-fast);
        }

        .project-card:hover .tech-tag {
          border-color: rgba(139, 92, 246, 0.2);
          background: rgba(139, 92, 246, 0.03);
        }

        .project-features-list {
          margin-bottom: 30px;
          background: rgba(255, 255, 255, 0.015);
          border-radius: 8px;
          padding: 18px;
          border: 1px solid rgba(255, 255, 255, 0.02);
          flex-grow: 1;
        }

        .features-title {
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 12px;
          text-transform: uppercase;
          letter-spacing: 0.03em;
        }

        .project-features-list ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .project-features-list li {
          font-size: 0.88rem;
          line-height: 1.4;
          color: var(--text-secondary);
          display: flex;
          gap: 10px;
          align-items: flex-start;
        }

        .bullet-check {
          color: var(--accent-secondary);
          font-weight: bold;
        }

        .project-actions {
          display: flex;
          gap: 12px;
          margin-top: auto;
        }

        .btn-card {
          flex: 1;
          padding: 10px 18px;
          font-size: 0.88rem;
          border-radius: 10px;
        }

        .disabled-btn {
          cursor: not-allowed;
          opacity: 0.6;
        }

        .projects-footer {
          display: flex;
          justify-content: center;
          margin-top: 20px;
        }

        .btn-explore {
          padding: 14px 30px;
          font-size: 1rem;
        }

        @media (max-width: 1200px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 576px) {
          .project-features-list {
            padding: 12px;
          }
          
          .project-actions {
            flex-direction: column;
          }
        }
      `}</style>
    </section>
  );
}
