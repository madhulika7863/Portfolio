import { useState } from 'react';

export default function Coding() {
  const [activeTab, setActiveTab] = useState('cpp');

  const snippets = {
    cpp: `// BinarySearch.cpp - DSA Foundation
#include <iostream>
#include <vector>

class Solution {
public:
    int search(std::vector<int>& nums, int target) {
        int left = 0;
        int right = nums.size() - 1;
        
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) {
                return mid; // Target found
            }
            if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return -1; // Target not found
    }
};`,
    python: `# AgentExecution.py - GenAI Application
import os
from google import genai
from google.genai import types

def run_research_agent(user_query: str):
    client = genai.Client()
    
    # Initialize agent configuration with web search tool
    config = types.GenerateContentConfig(
        system_instruction="You are an autonomous research agent. Gather facts using Search.",
        tools=[{"google_search": {}}],
        temperature=0.2
    )
    
    # Generate content utilizing reasoning loop
    response = client.models.generate_content(
        model='gemini-2.5-flash',
        contents=user_query,
        config=config
    )
    return response.text`
  };

  const dsaFocus = [
    { title: 'Core Language', desc: 'Expertise in C++ for optimal execution speed and resource management.' },
    { title: 'Problem Solving', desc: 'Focus on sorting, searching, array manipulations, hash tables, and graphs.' },
    { title: 'Optimization', desc: 'Analyzing and minimizing time complexity O(N log N) and memory allocation footprints.' },
    { title: 'Software Engineering', desc: 'Writing modular, clean, and self-documenting code structures.' }
  ];

  return (
    <section id="coding" className="coding-section section">
      <div className="section-header">
        <h2 className="section-title"><span className="gradient-text">Problem Solving & DSA</span></h2>
        <div className="section-subtitle">Algorithmic foundations that power complex automation architectures</div>
      </div>

      <div className="coding-grid">
        <div className="coding-info">
          <p className="coding-desc">
            Strong analytical background with a focus on <strong>Data Structures & Algorithms (DSA)</strong>. 
            Believer that robust AI applications must stand on highly optimized algorithmic foundations and clean data flow designs.
          </p>

          <div className="dsa-focus-grid">
            {dsaFocus.map((focus, index) => (
              <div key={index} className="focus-card">
                <h3 className="focus-card-title">
                  <span className="focus-bullet">•</span> {focus.title}
                </h3>
                <p className="focus-card-desc">{focus.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="coding-visual">
          <div className="ide-window">
            <div className="ide-header">
              <div className="ide-dots">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
              </div>
              <div className="ide-tabs">
                <button 
                  className={`ide-tab ${activeTab === 'cpp' ? 'active' : ''}`}
                  onClick={() => setActiveTab('cpp')}
                >
                  BinarySearch.cpp
                </button>
                <button 
                  className={`ide-tab ${activeTab === 'python' ? 'active' : ''}`}
                  onClick={() => setActiveTab('python')}
                >
                  AgentExecution.py
                </button>
              </div>
            </div>
            
            <div className="ide-content">
              <pre className="code-block">
                <code>
                  {snippets[activeTab]}
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .coding-section {
          padding-top: 100px;
          padding-bottom: 100px;
        }

        .coding-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 60px;
          align-items: center;
        }

        .coding-desc {
          font-size: 1.1rem;
          line-height: 1.6;
          color: var(--text-secondary);
          margin-bottom: 35px;
        }

        .coding-desc strong {
          color: var(--accent-primary);
        }

        .dsa-focus-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        .focus-card {
          background: rgba(255, 255, 255, 0.015);
          border: 1px solid var(--border-color);
          padding: 20px;
          border-radius: 12px;
          transition: var(--transition-fast);
        }

        .focus-card:hover {
          border-color: rgba(139, 92, 246, 0.15);
          background: rgba(139, 92, 246, 0.01);
          transform: translateY(-2px);
        }

        .focus-card-title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 8px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .focus-bullet {
          color: var(--accent-secondary);
        }

        .focus-card-desc {
          font-size: 0.85rem;
          color: var(--text-muted);
          line-height: 1.4;
        }

        /* IDE Window mockup */
        .ide-window {
          background: #090c15;
          border: 1px solid var(--border-color);
          border-radius: 14px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0,0,0,0.4);
          font-family: 'Courier New', Courier, monospace;
          min-height: 380px;
          display: flex;
          flex-direction: column;
        }

        .ide-header {
          background: #0d1222;
          border-bottom: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          padding: 0 15px;
          height: 44px;
        }

        .ide-dots {
          display: flex;
          gap: 6px;
          margin-right: 25px;
        }

        .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          display: inline-block;
        }

        .dot.red { background-color: #ff5f56; }
        .dot.yellow { background-color: #ffbd2e; }
        .dot.green { background-color: #27c93f; }

        .ide-tabs {
          display: flex;
          height: 100%;
        }

        .ide-tab {
          background: none;
          border: none;
          color: var(--text-dim);
          font-family: var(--font-heading);
          font-size: 0.82rem;
          font-weight: 500;
          padding: 0 20px;
          height: 100%;
          cursor: pointer;
          border-right: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          transition: var(--transition-fast);
        }

        .ide-tab:hover {
          color: var(--text-muted);
          background: rgba(255,255,255,0.02);
        }

        .ide-tab.active {
          color: var(--text-main);
          background: #090c15;
          border-top: 2px solid var(--accent-secondary);
        }

        .ide-content {
          padding: 20px;
          overflow-x: auto;
          flex-grow: 1;
          display: flex;
        }

        .code-block {
          color: #8be9fd;
          font-size: 0.82rem;
          line-height: 1.5;
          text-align: left;
          width: 100%;
        }

        .code-block code {
          display: block;
          white-space: pre;
        }

        @media (max-width: 991px) {
          .coding-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        @media (max-width: 576px) {
          .dsa-focus-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
