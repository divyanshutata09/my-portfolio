import React from 'react';
import './skills.css';

// 1. ADVANCED DATA SCHEMA
// Categorized into engineering domains to demonstrate architectural and systems-level expertise.
const SKILLS_DATABASE = [
  {
    id: "compiler-architecture",
    category: "Compiler & Language Architecture",
    description: "Designing deterministic, multi-paradigm language frontends and memory-safe linear type systems.",
    icon: (
      <svg className="domain-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    skills: [
      "Language Design (MYZON)", 
      "Abstract Syntax Trees (AST)", 
      "Linear Type-Theory", 
      "Zero-Cost Abstractions", 
      "Lexical Analysis"
    ],
    accent: "#a855f7" // Purple
  },
  {
    id: "runtime-jit",
    category: "Runtime & JIT Engines (DGTL)",
    description: "Engineering sub-microsecond virtualization engines, outperforming standard LLVM, MLIR, and V8 architectures.",
    icon: (
      <svg className="domain-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    skills: [
      "Dynamic JIT Optimization", 
      "Profile-Guided Ops (PGO)", 
      "Work-Stealing Schedulers", 
      "Lock-Free Concurrency", 
      "Memory Virtualization"
    ],
    accent: "#3b82f6" // Blue
  },
  {
    id: "systems-engineering",
    category: "Low-Level Systems & Hardware",
    description: "Bare-metal hardware programming, deterministic memory manipulation, and direct processor vectorization.",
    icon: (
      <svg className="domain-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
      </svg>
    ),
    skills: [
      "C / C++", 
      
      "SIMD Vectorization", 
      "WASM Native Targets", 
      
      "Operating Systems (OS)",
      "Linux / Ubuntu"
    ],
    accent: "#10b981" // Green
  },
  {
    id: "applied-domains",
    category: "Applied Domains & Full-Stack",
    description: "Scaling core architectures into production-grade client applications, AI systems, and trading pipelines.",
    icon: (
      <svg className="domain-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
    skills: [
      "Deep Learning Tensors", 
      "HFT Order Routing", 
      "React.js Architecture", 
      "Distributed DB States", 
      "Python / Data Structures",
      "JavaScript / TypeScript",
      "Django / HTML / CSS",
      "Database Management (DBMS)"
    ],
    accent: "#f59e0b" // Orange
  },
  {
    id: "ai-automation",
    category: "AI, Automation & Tools",
    description: "Deploying intelligent neural pipelines, robust workflow systems, and optimized orchestration architectures.",
    icon: (
      <svg className="domain-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    ),
    skills: [
      "Artificial Intelligence",
      "Machine Learning (ML)",
      "Large Language Models (LLMs)",
      "AI Agents",
      "CLI Development",
      "Workflow Automation",
      "Git Architecture"
    ],
    accent: "#ec4899" // Pink
  }
];

function Skills() {
  return (
    <section className="skills-section-container">
      {/* Decorative ambient background filter */}
      <div className="skills-ambient-glow" aria-hidden="true" />

      <div className="skills-wrapper">
        {/* Header Block */}
        <div className="skills-header">
          <span className="skills-pre-title">Core Competencies</span>
          <h2 className="skills-main-title">Technical Expertise</h2>
          <p className="skills-subtitle">
            Specializing in high-performance compiler design, sub-microsecond runtimes, and full-stack systems architecture.
          </p>
        </div>

        {/* Dynamic Multi-Grid Layout */}
        <div className="skills-grid">
          {SKILLS_DATABASE.map((domain) => (
            <div 
              key={domain.id} 
              className="skill-domain-card"
              style={{ '--domain-accent': domain.accent }}
            >
              
              {/* Domain Header & Icon */}
              <div className="domain-header-flex">
                <div className="domain-icon-wrapper">
                  {domain.icon}
                </div>
                <h3 className="domain-title">{domain.category}</h3>
              </div>
              
              <p className="domain-description">{domain.description}</p>

              {/* Skill Badges Array */}
              <div className="domain-badges-container">
                {domain.skills.map((skill, index) => (
                  <span key={index} className="skill-badge-pill">
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;