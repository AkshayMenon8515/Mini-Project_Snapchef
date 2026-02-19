import React from 'react';
import Header from '../components/Header';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <Header />
      
      <main className="about-main">
        <div className="container">
          {/* Hero Section */}
          <div className="about-hero">
            <h1 className="about-title">About SnapChef</h1>
            <p className="about-subtitle">
              SnapChef turns a simple photo of your ingredients into personalized, 
              step-by-step recipes—powered by AI and a love for great food.
            </p>
          </div>

          {/* Features Grid */}
          <div className="features-grid">
            {/* Feature 1 */}
            <div className="feature-card">
              <div className="feature-icon">🥗</div>
              <h3 className="feature-title">Reduce Food Waste</h3>
              <p className="feature-description">
                Use what you already have instead of buying more. SnapChef helps you 
                cook with ingredients on hand.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="feature-card">
              <div className="feature-icon">🌍</div>
              <h3 className="feature-title">Global Flavors</h3>
              <p className="feature-description">
                Explore cuisines from every corner of the world—Italian, Korean, Mexican, 
                Indian, and more.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3 className="feature-title">AI-Powered</h3>
              <p className="feature-description">
                Cutting-edge vision AI identifies your ingredients in seconds and matches 
                them to the perfect recipe.
              </p>
            </div>
          </div>

          {/* Mission Section */}
          <div className="mission-section">
            <h2 className="mission-title">Our Mission</h2>
            <p className="mission-text">
              We believe that everyone should be able to cook delicious meals with what they already have. 
              SnapChef was born from a simple idea: use technology to reduce food waste and make cooking 
              accessible, creative, and fun for everyone.
            </p>
          </div>

          {/* Stats Section */}
          <div className="stats-section">
            <div className="stat-item">
              <div className="stat-number">10K+</div>
              <div className="stat-label">Daily Users</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50K+</div>
              <div className="stat-label">Recipes Generated</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">30%</div>
              <div className="stat-label">Food Waste Reduced</div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="about-cta">
            <h3 className="cta-title">Ready to start cooking?</h3>
            <a href="/" className="cta-button">Try SnapChef Now</a>
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>SnapChef © {new Date().getFullYear()} - AI-Powered Recipe Generator</p>
      </footer>
    </div>
  );
};

export default About;