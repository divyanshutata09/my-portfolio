import React from 'react';
import './Projects.css';

const PROJECTS_DATABASE = [
  {
    id: "myzon-language",
    title: "MYZON Programming Language",
    category: "flagship",
    subtitle: "Unified Multi-Paradigm Compiler Ecosystem",
    description: "A next-generation compiled language built to unify deep-learning tensor structures, microsecond-latency HFT pipelines, distributed DB engine states, and reactive client interfaces under a single type-safe compilation target.",
    tech: ["World Class Language", "Safest", "Near Zero Latency", "Best Performance", "Made on the top of DGTL"],
    metrics: [
      { label: "Memory Safety", value: "Compile-Time Guard" },
      { label: "Execution Speed", value: "Bare-Metal Speed" },
      { label: "Target Code Compilation", value: "All Types with DGTL" }
    ],
    accentColor: "linear-gradient(135deg, #deff9a 0%, #22c55e 100%)",
    glowColor: "rgba(34, 197, 94, 0.25)",
    icon: (
      <svg className="sys-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9.75L16.5 12l-2.25 2.25m-4.5 0L7.5 12l2.25-2.25M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" />
      </svg>
    )
  },
  {
    id: "dgtl-engine",
    title: "DGTL Runtime & JIT Engine",
    category: "flagship",
    subtitle: "Deep General Purpose Transformation Layer",
    description: "A high-performance backend and optimization infrastructure written in C++, fully cross-platform with 13 distinct backends. Features advanced low-level engineering constructs including constant folding, control flow graphs, control flow guards, affinity masking, a polyhedral engine, an AI cost model, arena allocation, and NUMA optimizations. Supports JIT, AOT, and hybrid/adaptive compilation pipelines with an independent domain-specific language (DSL) to deliver microsecond-latency infrastructure for programming languages, HFT pipelines, and game engines.",
    tech: ["C++", "G++ Compiler", "Git", "JIT Compilation", "AOT Compilation", "Hybrid Pipelines", "Constant Folding", "Control Flow Graph", "Control Flow Guard", "Affinity Masking", "Polyhedral Engine", "AI Cost Model", "Arena Allocation", "NUMA", "Domain Specific Language (DSL)"],
    metrics: [
      { label: "Compiler Pipelines", value: "JIT, AOT & Adaptive" },
      { label: "Hardware Targets", value: "13 Cross-Platform" },
      { label: "Design Footprint", value: "Dependency-Free / Light" }
    ],
    accentColor: "linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)",
    glowColor: "rgba(99, 102, 241, 0.3)",
    icon: (
      <svg className="sys-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    )
  },
  {
    id: "nexora-cli",
    title: "Nexora - AI Agent & Workflow Automation CLI",
    category: "automation",
    subtitle: "Intelligent Production-Grade Command-Line Assistant",
    description: "Developed a production-grade AI-powered CLI tool engineered with TypeScript and Bun, introducing isolated execution environments via modular Agent, Plan, and Ask operating modes for intelligent system workflow orchestration. Outfitted with deep OpenRouter AI API configurations and asynchronous Telegram hooks to handle natural-language queries, background task flows, and rapid cross-platform command execution.",
    tech: ["TypeScript", "Bun", "OpenRouter API", "Telegram API", "Clack", "Chalk", "Figlet", "Markdown Rendering", "CLI Architecture", "Workflow Automation"],
    metrics: [
      { label: "Core Modules", value: "Agent, Plan, & Ask" },
      { label: "Interface Layout", value: "Interactive Terminal" },
      { label: "Target Scope", value: "Cross-Platform Support" }
    ],
    accentColor: "linear-gradient(135deg, #a855f7 0%, #ec4899 100%)",
    glowColor: "rgba(236, 72, 153, 0.25)",
    icon: (
      <svg className="sys-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    id: "instagram-analyzer",
    title: "Instagram Trend Analyzer",
    category: "analytics",
    subtitle: "Predictive Machine Learning & NLP Framework",
    description: "Built an end-to-end data processing and analytics pipeline designed to map user engagement metrics and perform predictive virality classification. Trained and tuned ensemble architectures using Random Forest and XGBoost for categorization tasks while creating a localized TF-IDF and cosine similarity matrix recommendation engine to supply contextual, topic-aware discovery recommendations.",
    tech: ["Python", "Pandas", "Scikit-Learn", "XGBoost", "TF-IDF", "NLP Matrix", "Matplotlib", "Joblib", "Machine Learning"],
    metrics: [
      { label: "Ensemble Models", value: "Random Forest / XGBoost" },
      { label: "Recommendation Metric", value: "Cosine Similarity" },
      { label: "Target Insight", value: "Virality Prediction" }
    ],
    accentColor: "linear-gradient(135deg, #f97316 0%, #eab308 100%)",
    glowColor: "rgba(234, 179, 8, 0.25)",
    icon: (
      <svg className="sys-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 12l3-3 3 3 4-4M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    )
  }
];

function Projects() {
  return (
    <section className="projects-section-container">
      {/* Decorative ambient background filter */}
      <div className="projects-ambient-backplane" aria-hidden="true" />

      <div className="projects-wrapper">
        
        {/* SECTION HEADER BLOCK */}
        <div className="projects-header-group">
          <span className="projects-pre-title">Production Initiatives</span>
          <h2 className="projects-main-title">Engineering Showcase</h2>
        </div>

        {/* DYNAMIC GRID LAYOUT CONTAINER (Directly rendering your collection) */}
        <div className="projects-grid-interface">
          {PROJECTS_DATABASE.map((project) => (
            <div 
              key={project.id} 
              className={`project-engineering-card ${project.category === "flagship" ? "flagship-class" : ""}`}
              style={{
                '--accent-gradient-var': project.accentColor,
                '--glow-color-var': project.glowColor
              }}
            >
              
              {/* Card Top Block */}
              <div className="card-top-assembly">
                {/* Dynamically Styled Decorative Hover Glow */}
                <div className="hover-glow-effect" />

                {/* Ambient Visual Indicator Tag */}
                <div className="card-icon-container">
                  {project.icon}
                </div>

                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-subtitle">{project.subtitle}</p>
                <p className="project-card-description">{project.description}</p>
              </div>

              {/* TELEMETRY METRIC READOUT */}
              <div className="telemetry-dashboard">
                {project.metrics.map((metric, idx) => (
                  <div key={idx} className="telemetry-row">
                    <span className="telemetry-label">{metric.label}</span>
                    <span className="telemetry-value">{metric.value}</span>
                  </div>
                ))}
              </div>

              {/* Card Footer Tech Badge Matrix */}
              <div className="card-bottom-assembly">
                <div className="badge-matrix-flex">
                  {project.tech.map((tag, tagIdx) => (
                    <span key={tagIdx} className="tech-matrix-badge">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;