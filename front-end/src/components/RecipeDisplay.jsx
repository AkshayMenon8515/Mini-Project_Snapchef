import React from 'react';
import './RecipeDisplay.css';
import { FiClock, FiUsers, FiChevronRight } from 'react-icons/fi';

const RecipeDisplay = ({ recipe }) => {
  return (
    <div className="recipe-container">
      <div className="recipe-header">
        <h2 className="recipe-title">{recipe.title}</h2>
        <div className="recipe-meta">
          <div className="meta-item">
            <FiClock />
            <span>Prep: {recipe.prepTime}</span>
          </div>
          <div className="meta-item">
            <FiClock />
            <span>Cook: {recipe.cookTime}</span>
          </div>
          <div className="meta-item">
            <FiUsers />
            <span>Serves: {recipe.servings}</span>
          </div>
        </div>
      </div>

      <div className="recipe-content">
        <div className="ingredients-section">
          <h3 className="section-title">
            <span className="title-icon">🥑</span>
            Ingredients
          </h3>
          <ul className="ingredients-list">
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index} className="ingredient-item">
                <FiChevronRight className="bullet-icon" />
                {ingredient}
              </li>
            ))}
          </ul>
        </div>

        <div className="instructions-section">
          <h3 className="section-title">
            <span className="title-icon">👨‍🍳</span>
            Instructions
          </h3>
          <ol className="instructions-list">
            {recipe.instructions.map((step, index) => (
              <li key={index} className="instruction-step">
                <div className="step-number">{index + 1}</div>
                <div className="step-content">{step}</div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {recipe.tips && (
        <div className="recipe-tips">
          <h4 className="tips-title">💡 Chef's Tip</h4>
          <p className="tips-content">{recipe.tips}</p>
        </div>
      )}

      <div className="recipe-actions">
        <button className="action-btn print-btn">Print Recipe</button>
        <button className="action-btn save-btn">Save for Later</button>
        <button className="action-btn share-btn">Share</button>
      </div>
    </div>
  );
};

export default RecipeDisplay;