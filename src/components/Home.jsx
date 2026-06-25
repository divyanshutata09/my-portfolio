import React from 'react';
import './Home.css';
import myPhoto from './my-photo.png'; // 1. Import your photo directly

const PROFILE_DATA = {
  name: "Divyanshu Tata",
  title: "Computer Science & Engineering (B.Tech, 2nd Year)",
  institution: "Indian Institute of Information Technology, Design and Manufacturing, Kurnool",
  location: "Andhra Pradesh, India",
  // avatarUrl has been completely removed from here
  bio: "Architect of the MYZON language ecosystem and DGTL optimization engine. Specializing in high-performance compiler design, sub-microsecond runtimes, and low-level systems virtualization.",
  socials: {
    github: "https://github.com/divyanshutata09/",
    linkedin: "https://www.linkedin.com/in/divyanshu-tata/"
  }
};

function Home({ setView }) {
  const { name, title, institution, location, bio, socials } = PROFILE_DATA;

  return (
    <section className="hero-container">
      <div className="ambient-blur-glow" aria-hidden="true" />
      
      <div className="hero-card">
        <div className="profile-image-wrapper">
          {/* 2. Your photo variable is used directly inside the src attribute here */}
          <img src={myPhoto} alt={`${name} Headshot`} className="profile-avatar" loading="eager" />
          <div className="status-indicator-badge">
            <span className="pulse-dot"></span>Active
          </div>
        </div>

        <div className="hero-content-frame">
          <span className="greeting-tagline">System Architect Matrix</span>
          <h1 className="display-name">{name}</h1>
          <h2 className="professional-title">{title}</h2>
          
          <p className="academic-institution">
            <svg className="location-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/>
            </svg>
            {institution}
          </p>
          
          <p className="geographic-location">
            <svg className="location-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
            </svg>
            {location}
          </p>

          <p className="profile-brief-bio">{bio}</p>

          <div className="action-button-group">
            <button className="primary-cta-btn" onClick={() => setView('projects')}>
              Explore My Projects
              <svg className="cta-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>

            <button className="secondary-action-btn" onClick={() => setView('skills')}>
              View Technical Skills
            </button>
            
            <a href={socials.github} target="_blank" rel="noreferrer" className="social-link-btn" aria-label="GitHub">
              <svg className="social-svg-icon" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.008.069-.008 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>

            <a href={socials.linkedin} target="_blank" rel="noreferrer" className="social-link-btn" aria-label="LinkedIn">
              <svg className="social-svg-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;