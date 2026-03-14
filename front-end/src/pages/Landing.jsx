import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import "./Landing.css";

const Landing = () => {

  const navigate = useNavigate();

  return (
    <div className="App">
      <Header />

      <main className="main-content">
        <div className="container">

          <section className="hero-section">

            <h1 className="hero-title">
              Turn Any Photo Into
              <br />
              <span className="hero-highlight">a Delicious Recipe</span>
            </h1>

            <p className="hero-subtitle">
              Upload an image or type ingredients to generate recipes.
            </p>

            <button
              className="generate-btn"
              onClick={() => navigate("/generate")}
            >
              Generate Recipe
            </button>

          </section>

        </div>
      </main>

      <footer className="footer">
        <p>
          SnapChef © {new Date().getFullYear()} - AI-Powered Recipe Generator
        </p>
        <p className="footer-note">
          Upload food images or enter ingredients manually
        </p>
      </footer>

    </div>
  );
};

export default Landing;