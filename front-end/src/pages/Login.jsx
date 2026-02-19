import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      // ✅ Store token
      localStorage.setItem("token", response.data.token);

      // ✅ Store username
      localStorage.setItem("username", response.data.user.name);

      // Redirect to landing page
      navigate("/");

    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Login failed"
      );
    }
  };

  return (
    <div className="login-page">
      <Header />
      
      <main className="login-main">
        <div className="container">
          <div className="login-wrapper">
            <div className="login-card">
              <h1 className="login-title">Welcome back</h1>
              <p className="login-subtitle">
                Sign in to access your saved recipes
              </p>

              <form onSubmit={handleSubmit} className="login-form">

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    placeholder="you@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Password</label>
                  <input
                    type="password"
                    placeholder="********"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <div className="form-options">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    <span>Remember me</span>
                  </label>
                  <Link to="/forgot-password" className="forgot-link">
                    Forgot password?
                  </Link>
                </div>

                {errorMessage && (
                  <div style={{ color: "red", fontSize: "0.9rem" }}>
                    {errorMessage}
                  </div>
                )}

                <button type="submit" className="login-button">
                  Sign In <span className="button-arrow">→</span>
                </button>

                <p className="signup-text">
                  Don't have an account? <Link to="/register">Sign up</Link>
                </p>

              </form>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>
          SnapChef © {new Date().getFullYear()} - AI-Powered Recipe Generator
        </p>
      </footer>
    </div>
  );
};

export default Login;
