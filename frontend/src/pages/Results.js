import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import '../App.css';

function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const { results, idea } = location.state || {};

  if(!results) {
    navigate('/');
    return null;
  }

  const chartData = [
    { subject: 'Demand', value: results.reddit_mentions / 2 },
    { subject: 'Trends', value: results.google_trends },
    { subject: 'Score', value: results.score * 10 },
    { subject: 'Market', value: 100 - (results.competitors * 5) },
  ];

  return (
    <div className="container">
      <div className="results-box">
        <h2>Results for: "{idea}"</h2>
        
        <div className="score">
          <h3>Validation Score</h3>
          <span className="score-number">{results.score}/10</span>
          <div className="progress-bar-bg">
            <div 
              className="progress-bar-fill"
              style={{width: `${results.score * 10}%`}}
            ></div>
          </div>
        </div>

        {/* Chart */}
        <div style={{width: '100%', height: 250, marginBottom: '25px'}}>
          <ResponsiveContainer>
            <RadarChart data={chartData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="subject" />
              <Radar
                dataKey="value"
                stroke="#667eea"
                fill="#667eea"
                fillOpacity={0.4}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-icon">💬</span>
            <span className="stat-number">{results.reddit_mentions}</span>
            <span className="stat-label">Reddit Mentions</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon">📈</span>
            <span className="stat-number">{results.google_trends}%</span>
            <span className="stat-label">Google Trends</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon">🏢</span>
            <span className="stat-number">{results.competitors}</span>
            <span className="stat-label">Competitors</span>
          </div>
        </div>

        <div className="cards">
          {results.strengths.map((s, i) => (
            <div key={i} className="card green">✅ {s}</div>
          ))}
          {results.weaknesses.map((w, i) => (
            <div key={i} className="card red">❌ {w}</div>
          ))}
          <div className="card blue">💡 {results.suggestion}</div>
        </div>

        <button
          className="try-again-btn"
          onClick={() => navigate('/')}
        >
          🔄 Try Another Idea
        </button>

        <button
          className="try-again-btn"
          style={{marginTop: '10px'}}
          onClick={() => navigate('/history')}
        >
          📋 View History
        </button>

      </div>
    </div>
  );
}

export default Results;