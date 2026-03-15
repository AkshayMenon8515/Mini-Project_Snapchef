import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import axios from 'axios';
import './Recipes.css';

const Recipes = () => {
  const [savedRecipes, setSavedRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch saved recipes on component mount
  useEffect(() => {
    const fetchSavedRecipes = async () => {
      const token = localStorage.getItem("token");
      
      // If no token, stop loading and just show the "Coming Soon" default view
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get("http://localhost:5000/api/saved-recipes", {
          headers: { Authorization: `Bearer ${token}` },
        });
        
        setSavedRecipes(Array.isArray(res.data) ? res.data : []);
      } catch (error) {
        console.error("Fetch Saved Recipes Error:", error);
        setError("Failed to load your saved recipes.");
      } finally {
        setLoading(false);
      }
    };

    fetchSavedRecipes();
  }, []);

  // Safe render helpers for ingredients and instructions
  const renderItem = (item) => {
    if (typeof item === "string") return item;
    if (typeof item === "object" && item !== null) {
      if (item.name) return `${item.quantity || ""} ${item.unit || ""} ${item.name}`.trim();
      return Object.values(item).join(" ");
    }
    return "";
  };

  return (
    <div className="recipes-page">
      <Header />
      
      <main className="recipes-main">
        <div className="container">
          {/* Hero Section (Always visible) */}
          <div className="recipes-hero">
            <h1 className="recipes-title">Recipe Collection</h1>
            <p className="recipes-subtitle">
              Browse all recipes in our database. Upload a photo on the home page 
              to find the best matches for your ingredients.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="error-message" style={{ textAlign: 'center', color: '#e74c3c', marginBottom: '20px' }}>
              <p>⚠️ {error}</p>
            </div>
          )}

          {/* CONDITIONAL RENDERING:
            If loading OR no recipes exist -> Show Coming Soon + Placeholders
            If recipes exist -> Show the Saved Recipes Grid
          */}
          {loading || savedRecipes.length === 0 ? (
            <>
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

              {/* Placeholder Grid (Acts as skeleton loader too!) */}
              <div className="placeholder-grid">
                {[1, 2, 3].map((num) => (
                  <div key={num} className="placeholder-card">
                    <div className="placeholder-image"></div>
                    <div className="placeholder-content">
                      <div className="placeholder-title"></div>
                      <div className="placeholder-meta"></div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            /* 🔥 REAL SAVED RECIPES GRID */
            <div className="saved-recipes-grid">
              {savedRecipes.map((recipe) => (
                <div key={recipe._id} className="real-recipe-card">
                  <div className="recipe-card-header">
                    <h3>{recipe.title}</h3>
                    <div className="recipe-card-meta">
                      <span>⏱️ {recipe.prepTime}</span>
                      <span>🍳 {recipe.cookTime}</span>
                      <span>🍽️ {recipe.servings}</span>
                    </div>
                  </div>
                  
                  <div className="recipe-card-body">
                    <h4>Ingredients</h4>
                    <ul>
                      {recipe.ingredients.map((ing, i) => (
                        <li key={i}>{renderItem(ing)}</li>
                      ))}
                    </ul>
                    
                    <h4>Instructions</h4>
                    <ol>
                      {recipe.instructions.map((inst, i) => (
                        <li key={i}>{renderItem(inst)}</li>
                      ))}
                    </ol>

                    {recipe.tips && (
                      <div className="recipe-card-tips">
                        <strong>Tips:</strong> {renderItem(recipe.tips)}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <footer className="footer">
        <p>SnapChef © {new Date().getFullYear()} - AI-Powered Recipe Generator</p>
      </footer>
    </div>
  );
};

export default Recipes;