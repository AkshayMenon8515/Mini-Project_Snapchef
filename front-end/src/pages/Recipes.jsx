import React from 'react';
import Header from '../components/Header';
import './Recipes.css';

const Recipes = () => {
  return (
    <div className="recipes-page">
      <Header />
      
      <main className="recipes-main">
        <div className="container">
          {/* Hero Section */}
          <div className="recipes-hero">
            <h1 className="recipes-title">Recipe Collection</h1>
            <p className="recipes-subtitle">
              Browse all recipes in our database. Upload a photo on the home page 
              to find the best matches for your ingredients.
            </p>
          </div>

          {/* Coming Soon Card */}
          <div className="coming-soon-card">
            <div className="coming-soon-icon">🍳</div>
            <h2 className="coming-soon-title">Recipes Coming Soon!</h2>
            <p className="coming-soon-text">
              We're cooking up something delicious in the kitchen. 
              Our full recipe database is being prepared and will be available soon.
            </p>
            
            {/* Features Preview */}
            <div className="features-preview">
              <div className="preview-item">
                <span className="preview-emoji">📸</span>
                <span>Upload & Match</span>
              </div>
              <div className="preview-item">
                <span className="preview-emoji">🔍</span>
                <span>Search Recipes</span>
              </div>
              <div className="preview-item">
                <span className="preview-emoji">❤️</span>
                <span>Save Favorites</span>
              </div>
              <div className="preview-item">
                <span className="preview-emoji">🌍</span>
                <span>Global Cuisine</span>
              </div>
            </div>

            {/* CTA Button */}
            <a href="/" className="home-button">
              Try SnapChef Now
            </a>
          </div>

          {/* Placeholder Grid (Visual only) */}
          <div className="placeholder-grid">
            <div className="placeholder-card">
              <div className="placeholder-image"></div>
              <div className="placeholder-content">
                <div className="placeholder-title"></div>
                <div className="placeholder-meta"></div>
              </div>
            </div>
            <div className="placeholder-card">
              <div className="placeholder-image"></div>
              <div className="placeholder-content">
                <div className="placeholder-title"></div>
                <div className="placeholder-meta"></div>
              </div>
            </div>
            <div className="placeholder-card">
              <div className="placeholder-image"></div>
              <div className="placeholder-content">
                <div className="placeholder-title"></div>
                <div className="placeholder-meta"></div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>SnapChef © {new Date().getFullYear()} - AI-Powered Recipe Generator</p>
      </footer>
    </div>
  );
};

export default Recipes;