import './Landing.css';  
import React, { useState } from 'react';
import Header from '../components/Header';
import FileUpload from '../components/FileUpload';
import RecipeDisplay from '../components/RecipeDisplay';
import LoadingSpinner from '../components/LoadingSpinner';
import './Landing.css'; // Create this

const Landing = () => {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generateRecipe = (imageFile) => {
    setLoading(true);
    setError(null);
    
    setTimeout(() => {
      const mockRecipe = {
        title: "Gourmet Avocado Toast",
        prepTime: "10 mins",
        cookTime: "5 mins",
        servings: 2,
        ingredients: [
          "2 ripe avocados",
          "4 slices artisan bread",
          "1 lemon, juiced",
          "2 cloves garlic, minced",
          "Salt and pepper to taste",
          "Red pepper flakes (optional)",
          "Fresh cilantro for garnish"
        ],
        instructions: [
          "Toast bread until golden brown",
          "Mash avocados with lemon juice, garlic, salt and pepper",
          "Spread avocado mixture generously on toast",
          "Garnish with red pepper flakes and cilantro",
          "Serve immediately"
        ],
        tips: "Add a poached egg for extra protein!"
      };
      
      setRecipe(mockRecipe);
      setLoading(false);
    }, 2000);
  };

  const handleImageUpload = (file) => {
    setUploadedImage(URL.createObjectURL(file));
    setRecipe(null);
    generateRecipe(file);
  };

  const handleReset = () => {
    setUploadedImage(null);
    setRecipe(null);
    setError(null);
  };

  return (
    <div className="App">
      <Header />
      
      <main className="main-content">
        <div className="container">
          <section className="hero-section">
            <h1 className="hero-title">
              Turn Any Photo Into<br />
              <span className="hero-highlight">a Delicious Recipe</span>
            </h1>
            <p className="hero-subtitle">
              Snap your ingredients, and our AI will craft step-by-step<br />
              recipes tailored to what you have.
            </p>
          </section>

          <FileUpload 
            onFileSelect={handleImageUpload}
            uploadedImage={uploadedImage}
            onReset={handleReset}
          />

          {loading && <LoadingSpinner />}

          {error && (
            <div className="error-message">
              <p>⚠️ {error}</p>
            </div>
          )}

          {recipe && <RecipeDisplay recipe={recipe} />}
        </div>
      </main>

      <footer className="footer">
        <p>SnapChef © {new Date().getFullYear()} - AI-Powered Recipe Generator</p>
        <p className="footer-note">Upload food images to get personalized recipes</p>
      </footer>
    </div>
  );
};

export default Landing;