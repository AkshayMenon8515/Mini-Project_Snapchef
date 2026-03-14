import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Landing from './pages/Landing';
import About from './pages/About';
import Recipes from './pages/Recipes';
import Login from './pages/Login';
import Register from './pages/Register';
import GenerateRecipe from "./pages/GenerateRecipe";
import './App.css';

/* 🔹 Dynamic Title Component */
function PageTitleManager() {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;

    switch (path) {
      case "/":
        document.title = "SnapChef";
        break;
      case "/how-it-works":
        document.title = "How It Works | SnapChef";
        break;
      case "/about":
        document.title = "About | SnapChef";
        break;
      case "/recipes":
        document.title = "Recipes | SnapChef";
        break;
      case "/login":
        document.title = "Login | SnapChef";
        break;
      case "/register":
        document.title = "Register | SnapChef";
        break;
      default:
        document.title = "SnapChef";
    }
  }, [location]);

  return null;
}

/* 🔹 Main App */
function App() {
  return (
    <Router>
      <PageTitleManager />

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/about" element={<About />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<div>Forgot Password (Coming Soon)</div>} />
        <Route path="/generate" element={<GenerateRecipe />} />
      </Routes>
    </Router>
  );
}

export default App;