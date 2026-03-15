import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Header from "../components/Header";
import { FiEye, FiEyeOff } from "react-icons/fi"; // 🔥 NEW: Import icons
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    password: "",
  });

  const [errorMessage, setErrorMessage] = useState("");
  const [strength, setStrength] = useState(0);
  
  // 🔥 NEW: State to toggle password visibility
  const [showPassword, setShowPassword] = useState(false);

  // 🔐 Strong password check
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
      [name]: value,
    });

    if (name === "password") {
      checkStrength(value);
    }

    setErrorMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (strength < 5) {
      setErrorMessage(
        "Password must be 8+ chars with uppercase, lowercase, number & special character"
      );
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        formData
      );

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("username", response.data.user.username);

      navigate("/");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Registration failed"
      );
    }
  };

  // 🔥 NEW: Toggle function
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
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

                {/* NAME */}
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* USERNAME */}
                <div className="form-group">
                  <label htmlFor="username">Username</label>
                  <input
                    type="text"
                    id="username"
                    name="username"
                    placeholder="Choose a username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* PASSWORD */}
                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  {/* 🔥 NEW: Added wrapper div for positioning */}
                  <div className="password-input-wrapper">
                    <input
                      type={showPassword ? "text" : "password"} // 🔥 NEW: Dynamic type
                      id="password"
                      name="password"
                      placeholder="Min 8 chars, include upper, lower, number & special"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                    {/* 🔥 NEW: Eye Icon Toggle */}
                    <button 
                      type="button" 
                      className="password-toggle-btn"
                      onClick={togglePasswordVisibility}
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                    </button>
                  </div>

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
                  Create Account →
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