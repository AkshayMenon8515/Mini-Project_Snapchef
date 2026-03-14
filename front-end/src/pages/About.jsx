import React from "react";
import Header from "../components/Header";
import "./About.css";

const About = () => {
  return (
    <div className="about-page">
      <Header />

      <main className="about-main">
        <div className="container">

          {/* HERO */}
          <div className="about-hero">
            <h1 className="about-title">About SnapChef</h1>
            <p className="about-subtitle">
              SnapChef turns a simple photo of your ingredients into personalized,
              step-by-step recipes powered by AI.
            </p>
          </div>

          {/* HOW IT WORKS */}
          <div className="how-section">

            <div className="how-header">
              <h2 className="how-title">How It Works</h2>
              <p className="how-subtitle">
                Three simple steps from photo to plate.
              </p>
            </div>

            <div className="steps-container">

              <div className="step-card">
                <div className="step-number">1</div>

                <div className="step-content">
                  <h3 className="step-title">Snap Your Ingredients</h3>

                  <p className="step-description">
                    Take a photo of whatever you have in your fridge, pantry,
                    or counter. Our AI identifies each ingredient instantly.
                  </p>

                  <div className="step-icon">📸</div>
                </div>
              </div>


              <div className="step-card">
                <div className="step-number">2</div>

                <div className="step-content">
                  <h3 className="step-title">AI Matches Recipes</h3>

                  <p className="step-description">
                    We search our recipe database and rank dishes based on
                    how well they match your available ingredients.
                  </p>

                  <div className="step-icon">🤖</div>
                </div>
              </div>


              <div className="step-card">
                <div className="step-number">3</div>

                <div className="step-content">
                  <h3 className="step-title">Cook & Enjoy</h3>

                  <p className="step-description">
                    Follow step-by-step instructions tailored to your ingredients
                    and start cooking instantly.
                  </p>

                  <div className="step-icon">🍳</div>
                </div>
              </div>

            </div>
          </div>

          {/* CTA */}
          <div className="about-cta">
            <h3 className="cta-title">Ready to start cooking?</h3>
            <a href="/" className="cta-button">Try SnapChef Now</a>
          </div>

        </div>
      </main>

      <footer className="footer">
        <p>SnapChef © {new Date().getFullYear()}</p>
      </footer>

    </div>
  );
};

export default About;