export default function Learning() {
  const learningAreas = [
    // {
    //   title: 'Generative AI Applications',
    //   description: 'Creating frontends and systems that ingest LLM responses. Focuses on stream parsing, markdown rendering, and interactive chat dialog states.',
    //   icon: (
    //     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    //       <circle cx="12" cy="12" r="10"></circle>
    //       <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
    //       <path d="M2 12h20"></path>
    //     </svg>
    //   )
    // },
    {
      title: 'LLM Integration',
      description: 'Integrating foundation models (Gemini, Claude, GPT) via REST APIs, handling key security, system prompts injection, and token tracking parameters.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
          <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
          <line x1="12" y1="22.08" x2="12" y2="12"></line>
        </svg>
      )
    },
    {
      title: 'RAG-Based Applications',
      description: 'Structuring Retrieval-Augmented Generation workflows. Setting up vector databases, text embedding routines, and injection strategies for customized knowledge bases.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
          <line x1="12" y1="11" x2="12" y2="17"></line>
          <line x1="9" y1="14" x2="15" y2="14"></line>
        </svg>
      )
    },
    {
      title: 'AI Agents Architecture',
      description: 'Studying agent execution templates: LangChain, crewAI, and basic Python agent scripts. Implementing task planners, tool call bindings, and agent validation loops.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
          <path d="M12 2v9M8 5h8"></path>
        </svg>
      )
    },
    // {
    //   title: 'GenAI System Evaluation',
    //   description: 'Investigating evaluation protocols. Learning how to check and track model output accuracy, prompt robustness, LLM latency metrics, and API call optimizations.',
    //   icon: (
    //     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    //       <line x1="18" y1="20" x2="18" y2="10"></line>
    //       <line x1="12" y1="20" x2="12" y2="4"></line>
    //       <line x1="6" y1="20" x2="6" y2="14"></line>
    //     </svg>
    //   )
    // },
    {
      title: 'Full-Stack AI Applications',
      description: 'Creating end-to-end applications where a React UI communicates with an Express backend that orchestrates database writes and LLM evaluations seamlessly.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
          <polyline points="2 17 12 22 22 17"></polyline>
          <polyline points="2 12 12 17 22 12"></polyline>
        </svg>
      )
    }
  ];

  return (
    <section id="learning" className="learning-section section">
      <div className="section-header">
        <h2 className="section-title"><span className="gradient-text">Currently Learning & Building</span></h2>
        <div className="section-subtitle">Active domains of academic research and implementation projects</div>
      </div>

      <div className="learning-grid">
        {learningAreas.map((area, index) => (
          <div key={index} className="premium-card learning-card">
            <div className="learning-icon-box">
              {area.icon}
            </div>
            <h3 className="learning-card-title">{area.title}</h3>
            <p className="learning-card-desc">{area.description}</p>
          </div>
        ))}
      </div>

      <style>{`
        .learning-section {
          padding-top: 100px;
          padding-bottom: 100px;
        }

        .learning-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
          gap: 30px;
        }

        .learning-card {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          transition: var(--transition-normal);
        }

        .learning-card:hover {
          border-color: var(--border-cyan-glow);
        }

        .learning-icon-box {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          background: rgba(0, 245, 255, 0.08);
          border: 1px solid rgba(0, 245, 255, 0.15);
          color: var(--accent-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 22px;
        }

        .learning-card-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 12px;
        }

        .learning-card-desc {
          font-size: 0.92rem;
          line-height: 1.6;
          color: var(--text-muted);
        }

        @media (max-width: 576px) {
          .learning-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
