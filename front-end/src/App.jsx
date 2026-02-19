import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import HowItWorks from './pages/HowItWorks';
import About from './pages/About';
import Recipes from './pages/Recipes';    // ← ADD THIS
import Login from './pages/Login';
import Register from './pages/Register';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/about" element={<About />} />
        <Route path="/recipes" element={<Recipes />} />     {/* ← ADD THIS */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<div>Forgot Password (Coming Soon)</div>} />
      </Routes>
    </Router>
  );
}

export default App;