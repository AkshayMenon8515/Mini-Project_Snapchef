import React from 'react';
import Header from '../components/Header';
import './HowItWorks.css';

const HowItWorks = () => {
  return (
    <div className="how-it-works-page">
      <Header />
      
      <main className="how-it-works-main">
        <div className="container">
          <div className="how-header">
            <h1 className="how-title">How It Works</h1>
            <p className="how-subtitle">Three simple steps from photo to plate.</p>
          </div>

          <div className="steps-container">
            {/* Step 1 */}
            <div className="step-card">
              <div className="step-number">1</div>
              <div className="step-content">
                <h2 className="step-title">Snap Your Ingredients</h2>
                <p className="step-description">
                  Take a photo of whatever you have in your fridge, pantry, or on the counter. 
                  Our AI identifies each ingredient instantly.
                </p>
                <div className="step-icon">📸</div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="step-card">
              <div className="step-number">2</div>
              <div className="step-content">
                <h2 className="step-title">AI Matches Recipes</h2>
                <p className="step-description">
                  We search our curated recipe database and rank dishes by how well they match 
                  your available ingredients — plus suggest easy substitutions.
                </p>
                <div className="step-icon">🤖</div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="step-card">
              <div className="step-number">3</div>
              <div className="step-content">
                <h2 className="step-title">Cook & Enjoy</h2>
                <p className="step-description">
                  Follow step-by-step instructions tailored to your ingredients. 
                  Filter by region, prep time, or dietary preference.
                </p>
                <div className="step-icon">🍳</div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>SnapChef © {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
};

export default HowItWorks;