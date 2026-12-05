import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

function Home() {
  const [idea, setIdea] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleValidate = async () => {
    if(idea.trim() === '') return;
    setLoading(true);
    
    try {
      const response = await fetch(`http://localhost:8000/validate?idea=${idea}`);
      const data = await response.json();
      navigate('/results', { state: { results: data, idea: idea } });
    } catch(error) {
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>🚀 StartupLens</h1>
      <p>Enter your startup idea — we will validate it for you!</p>

      <div className="input-box">
        <input
          type="text"
          placeholder="e.g. Tiffin service for IT professionals in Lahore"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
        />
        <button onClick={handleValidate}>
          {loading ? 'Analyzing...' : 'Validate!'}
        </button>
      </div>

      {loading && (
        <div className="loading-box">
          <div className="spinner"></div>
          <p>Analyzing your idea...</p>
        </div>
      )}
    </div>
  );
}

export default Home;