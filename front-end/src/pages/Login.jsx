import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Header from "../components/Header";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [showPassword, setShowPassword] = useState(false); // NEW

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        { username, password }
      );

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("username", response.data.user.username);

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
                Sign in to continue cooking smarter
              </p>

              <form onSubmit={handleSubmit} className="login-form">

                {/* USERNAME */}
                <div className="form-group">
                  <label>Username</label>
                  <input
                    type="text"
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>

                {/* PASSWORD */}
                <div className="form-group password-group">
                  <label>Password</label>

                  <div className="password-input-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="********"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />

                    <span
                      className="toggle-password"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? "🙈" : "👁"}
                    </span>
                  </div>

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
                </div>

                {errorMessage && (
                  <div style={{ color: "red", fontSize: "0.9rem" }}>
                    {errorMessage}
                  </div>
                )}

                <button type="submit" className="login-button">
                  Sign In →
                </button>

                <p className="signup-text">
                  Don't have an account?{" "}
                  <Link to="/register">Sign up</Link>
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