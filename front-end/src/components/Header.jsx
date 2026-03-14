import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiLogOut } from "react-icons/fi";
import "./Header.css";

const Header = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/login");
  };

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  return (
    <header className="header">
      <div className="header-container">

        {/* Logo */}
        <Link to="/" className="logo">
          SnapChef
        </Link>

        {/* Navigation */}
        <nav className="nav-links">
          <Link to="/recipes">Recipes</Link>
          <Link to="/about">About</Link>
        </nav>

        {/* Right Side */}
        <div className="auth-section">
          {token ? (
            <div className="user-menu">

              <div className="welcome-pill" onClick={toggleMenu}>
                Welcome, {username}
              </div>

              {showMenu && (
                <div className="logout-dropdown">
                  <button onClick={handleLogout}>
                    <FiLogOut />
                    Logout
                  </button>
                </div>
              )}

            </div>
          ) : (
            <Link to="/login" className="sign-btn">
              Sign In
            </Link>
          )}
        </div>

      </div>
    </header>
  );
};

export default Header;