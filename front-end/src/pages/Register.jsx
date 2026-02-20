import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import './Register.css';

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    displayName: '',
    email: '',
    password: ''
  });

  const [errorMessage, setErrorMessage] = useState('');
  const [strength, setStrength] = useState(0);

  // 🔐 Strong password check (NO MAX LIMIT)
  const checkStrength = (value) => {
    let score = 0;

    if (value.length >= 8) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[a-z]/.test(value)) score++;
    if (/\d/.test(value)) score++;
    if (/[@$!%*?&]/.test(value)) score++;

    setStrength(score);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

    if (name === "password") {
      checkStrength(value);
    }

    setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const allowedEmailRegex = /^[a-zA-Z0-9._%+-]+@(gmail|yahoo)\.com$/;

    if (!allowedEmailRegex.test(formData.email)) {
      setErrorMessage("Only Gmail or Yahoo addresses allowed");
      return;
    }

    if (strength < 5) {
      setErrorMessage("Password must be at least 8 characters and include uppercase, lowercase, number and special character");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        formData
      );

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("username", response.data.user.name);

      navigate("/");

    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Registration failed"
      );
    }
  };

  return (
    <div className="register-page">
      <Header />

      <main className="register-main">
        <div className="container">
          <div className="register-wrapper">
            <div className="register-card">
              <h1 className="register-title">Create your account</h1>
              <p className="register-subtitle">
                Join SnapChef and start cooking smarter
              </p>

              <form onSubmit={handleSubmit} className="register-form">

                <div className="form-group">
                  <label htmlFor="displayName">Display Name</label>
                  <input
                    type="text"
                    id="displayName"
                    name="displayName"
                    placeholder="Your name"
                    value={formData.displayName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="you@gmail.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  <small style={{ color: "gray" }}>
                    Only Gmail or Yahoo emails allowed
                  </small>
                </div>

                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Min 8 chars, include upper, lower, number & special"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />

                  <div className="strength-bar-container">
                    <div className={`strength-bar strength-${strength}`}></div>
                  </div>

                  <p className="strength-text">
                    {strength <= 2 && "Weak Password"}
                    {(strength === 3 || strength === 4) && "Medium Password"}
                    {strength === 5 && "Strong Password"}
                  </p>
                </div>

                {errorMessage && (
                  <div style={{ color: "red", fontSize: "0.9rem" }}>
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  className="register-button"
                  disabled={strength < 5}
                >
                  Create Account <span className="button-arrow">→</span>
                </button>

                <p className="login-text">
                  Already have an account? <Link to="/login">Sign in</Link>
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

export default Register;