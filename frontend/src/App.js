import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import Results from './pages/Results';
import History from './pages/History';
import About from './pages/About';

function Navbar() {
  return (
    <nav className="navbar">
      <a href="/">🚀 StartupLens</a>
      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/history">History</a>
        <a href="/about">About</a>
      </div>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/results" element={<Results />} />
        <Route path="/history" element={<History />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;