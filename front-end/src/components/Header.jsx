import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/");
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">

          <div className="logo">
            <span className="logo-icon">🍳</span>
            <Link to="/" className="logo-text">SnapChef</Link>
          </div>

          <nav className="nav">
            <Link to="/how-it-works" className="nav-link">How It Works</Link>
            <Link to="/recipes" className="nav-link">Recipes</Link>
            <Link to="/about" className="nav-link">About</Link>

            {username ? (
              <div
                ref={menuRef}
                style={{ position: "relative" }}
              >
                <span
                  className="nav-btn"
                  style={{ cursor: "pointer" }}
                  onClick={() => setShowMenu(!showMenu)}
                >
                  Welcome, {username}
                </span>

                {showMenu && (
                  <div
                    style={{
                      position: "absolute",
                      top: "40px",
                      right: "0",
                      background: "white",
                      border: "1px solid #ddd",
                      borderRadius: "8px",
                      padding: "10px",
                      boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
                    }}
                  >
                    <button
                      onClick={handleLogout}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: "red",
                        fontWeight: "500"
                      }}
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="nav-btn">
                Sign In
              </Link>
            )}

          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
