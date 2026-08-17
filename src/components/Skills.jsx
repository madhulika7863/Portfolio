import { useState } from 'react';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Skills' },
    // { id: 'ai', label: 'AI & Machine Learning' },
    { id: 'frontend', label: 'Frontend Dev' },
    { id: 'backend', label: 'Backend Dev' },
    { id: 'database', label: 'Databases' },
    { id: 'tools', label: 'Tools & Platforms' },
  ];

  const skillData = [
    // // AI & Machine Learning
    // { name: 'Python', category: 'ai', rating: 90 },
    // { name: 'Generative AI', category: 'ai', rating: 92 },
    // { name: 'LLM Applications', category: 'ai', rating: 88 },
    // { name: 'Prompt Engineering', category: 'ai', rating: 95 },
    // { name: 'RAG Fundamentals', category: 'ai', rating: 85 },
    // { name: 'AI Agents', category: 'ai', rating: 82 },
    // { name: 'AI API Integration', category: 'ai', rating: 90 },
    // { name: 'AI Chatbots', category: 'ai', rating: 92 },
    // { name: 'Machine Learning', category: 'ai', rating: 78 },
    // { name: 'GenAI Evaluation', category: 'ai', rating: 80 },

    // Frontend
    { name: 'React.js', category: 'frontend', rating: 92 },
    { name: 'JavaScript', category: 'frontend', rating: 90 },
    { name: 'HTML5', category: 'frontend', rating: 95 },
    { name: 'CSS3', category: 'frontend', rating: 90 },
    { name: 'Tailwind CSS', category: 'frontend', rating: 92 },
    // { name: 'Bootstrap', category: 'frontend', rating: 85 },
    { name: 'Vite', category: 'frontend', rating: 90 },
    { name: 'Responsive Design', category: 'frontend', rating: 92 },

    // Backend
    { name: 'Node.js', category: 'backend', rating: 88 },
    { name: 'Express.js', category: 'backend', rating: 88 },
    { name: 'REST APIs', category: 'backend', rating: 92 },
    { name: 'JWT Auth', category: 'backend', rating: 88 },
    { name: 'Socket.IO', category: 'backend', rating: 82 },

    // Databases
    { name: 'MongoDB', category: 'database', rating: 85 },
    { name: 'MongoDB Atlas', category: 'database', rating: 85 },
    { name: 'MySQL', category: 'database', rating: 80 },
    // { name: 'Firebase', category: 'database', rating: 82 },

    // Tools
    { name: 'Git', category: 'tools', rating: 88 },
    { name: 'GitHub', category: 'tools', rating: 90 },
    { name: 'VS Code', category: 'tools', rating: 92 },
    { name: 'Postman', category: 'tools', rating: 90 },
    { name: 'Vercel', category: 'tools', rating: 88 },
    { name: 'Render', category: 'tools', rating: 82 },
  ];

  const categoryIcons = {
    ai: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
        <circle cx="12" cy="12" r="4"></circle>
      </svg>
    ),
    frontend: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
        <line x1="8" y1="21" x2="16" y2="21"></line>
        <line x1="12" y1="17" x2="12" y2="21"></line>
      </svg>
    ),
    backend: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
        <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"></path>
      </svg>
    ),
    database: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
      </svg>
    ),
    tools: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
      </svg>
    )
  };

  const filteredSkills = activeCategory === 'all'
    ? skillData
    : skillData.filter(skill => skill.category === activeCategory);

  // Group skills by category for the structured display
  const groupedSkills = {
    // ai: skillData.filter(s => s.category === 'ai'),
    frontend: skillData.filter(s => s.category === 'frontend'),
    backend: skillData.filter(s => s.category === 'backend'),
    database: skillData.filter(s => s.category === 'database'),
    tools: skillData.filter(s => s.category === 'tools'),
  };

  return (
    <section id="skills" className="skills-section section">
      <div className="section-header">
        <h2 className="section-title"><span className="gradient-text">Skills & Expertises</span></h2>
        <div className="section-subtitle">Categorized technical capabilities and intelligence architectures</div>
      </div>

      {/* Filter Tabs */}
      <div className="skills-filter-container">
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="skills-cards-grid">
        {activeCategory === 'all' ? (
          // Display Grouped Cards for "All" view
          Object.keys(groupedSkills).map((key) => (
            <div key={key} className="premium-card skill-group-card">
              <div className="skill-group-header">
                <div className={`skill-group-icon ${key}`}>
                  {categoryIcons[key]}
                </div>
                <h3 className="skill-group-title">
                  {
                    // key === 'ai' ? 'AI & Machine Learning' :
                    key === 'frontend' ? 'Frontend' :
                      key === 'backend' ? 'Backend' :
                        key === 'database' ? 'Databases' : 'Tools & Platforms'}
                </h3>
              </div>
              <div className="skill-pills-container">
                {groupedSkills[key].map((skill, idx) => (
                  <div key={idx} className="skill-pill">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-bullet"></span>
                  </div>
                ))}
              </div>
            </div>
          ))
        ) : (
          // Display Detailed Skill progress cards for filtered view
          <div className="filtered-skills-container">
            {filteredSkills.map((skill, idx) => (
              <div key={idx} className="premium-card filtered-skill-card">
                <div className="filtered-skill-meta">
                  <span className="filtered-skill-name">{skill.name}</span>
                  <span className="filtered-skill-percent">{skill.rating}%</span>
                </div>
                <div className="skill-progress-track">
                  <div
                    className="skill-progress-bar"
                    style={{ width: `${skill.rating}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .skills-section {
          padding-top: 100px;
          padding-bottom: 100px;
        }

        .skills-filter-container {
          display: flex;
          justify-content: center;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 50px;
        }

        .filter-btn {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          color: var(--text-muted);
          padding: 10px 22px;
          border-radius: 25px;
          cursor: pointer;
          font-family: var(--font-heading);
          font-weight: 500;
          font-size: 0.9rem;
          transition: var(--transition-normal);
        }

        .filter-btn:hover {
          background: rgba(255, 255, 255, 0.08);
          color: var(--text-main);
          border-color: rgba(255, 255, 255, 0.2);
        }

        .filter-btn.active {
          background: var(--accent-gradient);
          color: var(--bg-deep);
          font-weight: 700;
          border-color: transparent;
          box-shadow: 0 0 20px rgba(0, 245, 255, 0.25);
        }

        .skills-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 30px;
        }

        .skill-group-card {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          height: 100%;
        }

        .skill-group-header {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 25px;
        }

        .skill-group-icon {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .skill-group-icon.ai {
          background: rgba(139, 92, 246, 0.1);
          color: var(--accent-primary);
          border-color: rgba(139, 92, 246, 0.2);
        }

        .skill-group-icon.frontend {
          background: rgba(0, 245, 255, 0.08);
          color: var(--accent-secondary);
          border-color: rgba(0, 245, 255, 0.2);
        }

        .skill-group-icon.backend {
          background: rgba(239, 68, 68, 0.08);
          color: #ef4444;
          border-color: rgba(239, 68, 68, 0.2);
        }

        .skill-group-icon.database {
          background: rgba(16, 185, 129, 0.08);
          color: #10b981;
          border-color: rgba(16, 185, 129, 0.2);
        }

        .skill-group-icon.tools {
          background: rgba(245, 158, 11, 0.08);
          color: #f59e0b;
          border-color: rgba(245, 158, 11, 0.2);
        }

        .skill-group-title {
          font-size: 1.2rem;
          font-weight: 700;
        }

        .skill-pills-container {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .skill-pill {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          padding: 8px 16px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: var(--transition-fast);
        }

        .skill-pill:hover {
          background: rgba(255, 255, 255, 0.07);
          border-color: rgba(139, 92, 246, 0.3);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(139, 92, 246, 0.08);
        }

        .skill-name {
          font-size: 0.88rem;
          font-weight: 500;
          color: var(--text-secondary);
        }

        .skill-bullet {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background-color: var(--accent-secondary);
          display: inline-block;
        }

        /* Filtered Detailed Skills Styles */
        .filtered-skills-container {
          grid-column: 1 / -1;
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 24px;
        }

        .filtered-skill-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .filtered-skill-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .filtered-skill-name {
          font-weight: 600;
          font-size: 1rem;
          color: var(--text-main);
        }

        .filtered-skill-percent {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--accent-secondary);
        }

        .skill-progress-track {
          width: 100%;
          height: 6px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 3px;
          overflow: hidden;
        }

        .skill-progress-bar {
          height: 100%;
          border-radius: 3px;
          background: var(--accent-gradient);
          box-shadow: 0 0 10px rgba(0, 245, 255, 0.5);
          transition: width 1s cubic-bezier(0.4, 0, 0.2, 1);
        }

        @media (max-width: 576px) {
          .skills-cards-grid {
            grid-template-columns: 1fr;
          }
          
          .filtered-skills-container {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
