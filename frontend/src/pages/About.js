import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

function About() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="results-box">
        <h2>🚀 About StartupLens</h2>
        
        <p style={{color:'#555', lineHeight:'1.8', marginBottom:'20px'}}>
          StartupLens is an AI-powered startup idea validator that helps 
          entrepreneurs make data-driven decisions before investing time and money.
        </p>

        <div className="cards">
          <div className="card green">
            ✅ Real Google Trends data
          </div>
          <div className="card blue">
            💡 Smart scoring algorithm
          </div>
          <div className="card green">
            ✅ Competition analysis
          </div>
          <div className="card blue">
            💡 History tracking
          </div>
        </div>

        <h3 style={{margin:'25px 0 15px', color:'#444'}}>🛠️ Tech Stack</h3>
        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-icon">⚛️</span>
            <span className="stat-label">React Frontend</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon">🐍</span>
            <span className="stat-label">Python FastAPI</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon">🗄️</span>
            <span className="stat-label">SQLite Database</span>
          </div>
        </div>

        <button
          className="try-again-btn"
          style={{marginTop: '20px'}}
          onClick={() => navigate('/')}
        >
          🏠 Back to Home
        </button>
      </div>
    </div>
  );
}

export default About;