import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

function History() {
  const [history, setHistory] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:8000/history')
      .then(res => res.json())
      .then(data => setHistory(data.history));
  }, []);

  return (
    <div className="container">
      <div className="results-box">
        <h2>📋 Past Validations</h2>
        
        {history.length === 0 ? (
          <p style={{textAlign:'center', color:'#888'}}>No validations yet!</p>
        ) : (
          history.map((item, i) => (
            <div key={i} className="history-item">
              <span className="history-idea">{item.idea}</span>
              <span className="history-score">{item.score}/10</span>
              <span className="history-date">{item.created_at}</span>
            </div>
          ))
        )}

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

export default History;