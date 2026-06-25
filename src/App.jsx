import React, { useState } from 'react';
import Home from './components/Home';
import Projects from './components/Projects';
import Skills from './components/Skills';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('home');

  return (
    <div className="app-workspace-shell">
      {/* Dynamic Global Execution Navigation Header */}
      <nav className="global-navbar">
        <div className="nav-brand-logo" onClick={() => setCurrentView('home')}>
          DT<span className="brand-dot">.</span>OS
        </div>
        <div className="nav-navigation-links">
          <button 
            className={`nav-item-tab ${currentView === 'home' ? 'active-tab' : ''}`}
            onClick={() => setCurrentView('home')}
          >
            Home
          </button>
          <button 
            className={`nav-item-tab ${currentView === 'projects' ? 'active-tab' : ''}`}
            onClick={() => setCurrentView('projects')}
          >
            Projects
          </button>
          <button 
            className={`nav-item-tab ${currentView === 'skills' ? 'active-tab' : ''}`}
            onClick={() => setCurrentView('skills')}
          >
            Expertise
          </button>
        </div>
      </nav>

      {/* Dynamic Viewport Execution Matrix */}
      <main className="view-render-envelope">
        {currentView === 'home' && <Home setView={setCurrentView} />}
        {currentView === 'projects' && <Projects />}
        {currentView === 'skills' && <Skills />}
      </main>
    </div>
  );
}

export default App;