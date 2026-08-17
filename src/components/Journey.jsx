export default function Journey() {
  const steps = [
    {
      title: 'Full Stack Development',
      badge: 'Foundation',
      tech: 'React.js, Node.js, Express.js, MongoDB, REST APIs',
      desc: 'Built the architectural core of software systems. Mastered frontend interface design, state management, REST API development, backend database schemas, and session controls. Created multiple production-ready CRUD web projects.'
    },
    {
      title: 'Generative AI',
      badge: 'Exploration & Prompting',
      tech: 'Google Gemini API, Prompt Engineering, Embeddings',
      desc: 'Transitioned into the AI domain by integrating Large Language Models into full-stack code bases. Mastered advanced prompt engineering techniques, structured outputs formatting, and document embedding generations.'
    },
    {
      title: 'Retrieval-Augmented Generation (RAG)',
      badge: 'Contextual Retrieval',
      tech: 'Vector Databases, Indexing, Semantic Search',
      desc: 'Developed systems to solve LLM hallucination issues. Studied vector database storage solutions, document segmentation strategies, semantic indexing models, and contextual retrieval pipelines to ground model responses.'
    },
    {
      title: 'AI Agents',
      badge: 'Autonomous Systems',
      tech: 'Reasoning Loops (ReAct), Tool Integration, Custom Memory',
      desc: 'Engineered cognitive automation loops. Designed autonomous agent architectures that can analyze instructions, select and execute local tools (like search engines or calculators), evaluate results, and maintain state memory.'
    },
    {
      title: 'GenAI Application Engineering',
      badge: 'Production & Evaluation',
      tech: 'System Evaluation, Safety Guardrails, Optimization',
      desc: 'Scaling intelligent applications to production. Focuses on prompt optimization testing, GenAI system evaluation (validating correctness, security, and latency), safety guardrails implementation, and cost efficiency.'
    }
  ];

  return (
    <section id="journey" className="journey-section section">
      <div className="section-header">
        <h2 className="section-title"><span className="gradient-text">My Journey into Generative AI</span></h2>
        <div className="section-subtitle">Bridging engineering disciplines to construct cognitive systems</div>
      </div>

      <div className="timeline-container">
        <div className="timeline-line"></div>

        {steps.map((step, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-marker">
              <span className="marker-inner"></span>
            </div>

            <div className="premium-card timeline-card">
              <div className="timeline-card-header">
                <h3 className="timeline-step-title">{step.title}</h3>
                <span className="timeline-step-badge">{step.badge}</span>
              </div>

              <div className="timeline-step-tech">
                <span className="tech-label">Focus Stack:</span> {step.tech}
              </div>

              <p className="timeline-step-desc">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .journey-section {
          padding-top: 100px;
          padding-bottom: 100px;
        }

        .timeline-container {
          max-width: 900px;
          margin: 0 auto;
          position: relative;
          padding-left: 50px;
        }

        .timeline-line {
          position: absolute;
          left: 19px;
          top: 10px;
          bottom: 10px;
          width: 3px;
          background: linear-gradient(to bottom, var(--accent-primary) 0%, var(--accent-secondary) 100%);
          box-shadow: 0 0 10px rgba(139, 92, 246, 0.2);
        }

        .timeline-item {
          position: relative;
          margin-bottom: 40px;
        }

        .timeline-item:last-child {
          margin-bottom: 0;
        }

        .timeline-marker {
          position: absolute;
          left: -50px;
          top: 20px;
          width: 41px;
          height: 41px;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 5;
        }

        .marker-inner {
          width: 15px;
          height: 15px;
          border-radius: 50%;
          background: var(--bg-deep);
          border: 3px solid var(--accent-primary);
          box-shadow: 0 0 10px var(--accent-primary);
          transition: var(--transition-fast);
        }

        .timeline-item:hover .marker-inner {
          background: var(--accent-secondary);
          border-color: var(--accent-secondary);
          box-shadow: 0 0 15px var(--accent-secondary);
          transform: scale(1.2);
        }

        .timeline-card {
          padding: 26px 30px;
          border-left: 4px solid var(--border-color);
        }

        .timeline-item:hover .timeline-card {
          border-left-color: var(--accent-secondary);
        }

        .timeline-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 12px;
        }

        .timeline-step-title {
          font-size: 1.3rem;
          font-weight: 800;
          color: var(--text-main);
        }

        .timeline-step-badge {
          background: rgba(139, 92, 246, 0.1);
          border: 1px solid rgba(139, 92, 246, 0.2);
          color: #a78bfa;
          padding: 4px 10px;
          border-radius: 12px;
          font-size: 0.78rem;
          font-weight: 600;
        }

        .timeline-step-tech {
          font-size: 0.88rem;
          color: var(--text-muted);
          margin-bottom: 15px;
        }

        .tech-label {
          color: var(--accent-secondary);
          font-weight: 600;
        }

        .timeline-step-desc {
          font-size: 0.94rem;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        @media (max-width: 768px) {
          .timeline-container {
            padding-left: 35px;
          }

          .timeline-line {
            left: 12px;
          }

          .timeline-marker {
            left: -35px;
            width: 27px;
            height: 27px;
          }

          .marker-inner {
            width: 11px;
            height: 11px;
          }
        }
      `}</style>
    </section>
  );
}
