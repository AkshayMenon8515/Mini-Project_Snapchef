import React, { useState } from "react";
import Header from "../components/Header";
import FileUpload from "../components/FileUpload";
import RecipeDisplay from "../components/RecipeDisplay";
import LoadingSpinner from "../components/LoadingSpinner";
import "./GenerateRecipe.css";

const GenerateRecipe = () => {
  // 1. Reverted to singular state
  const [uploadedImage, setUploadedImage] = useState(null);
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 2. Reverted handler to accept a single file and create ONE preview URL
  const handleImageUpload = (file) => {
    setUploadedImage(URL.createObjectURL(file));
    setRecipe(null);
    setError(null);
  };

  const handleReset = () => {
    // Reverted back to null
    setUploadedImage(null);
    setRecipe(null);
    setError(null);
  };

  return (
    <div className="App">
      <Header />

      <main className="main-content">
        <div className="container">
          <div className="upload-wrapper">
            <FileUpload
              onFileSelect={handleImageUpload}
              uploadedImage={uploadedImage} // 3. Passing the singular string
              onReset={handleReset}
              setRecipe={setRecipe}
              setLoading={setLoading}
              setError={setError}
            />
          </div>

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
        <p>© 2026 SnapChef — AI Powered Recipe Generator</p>
        <span className="footer-note">
          Upload an ingredient or food image to generate recipes instantly.
        </span>
      </footer>
    </div>
  );
};

export default GenerateRecipe;