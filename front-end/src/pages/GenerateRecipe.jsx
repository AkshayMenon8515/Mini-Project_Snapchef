import React, { useState } from "react";
import Header from "../components/Header";
import FileUpload from "../components/FileUpload";
import RecipeDisplay from "../components/RecipeDisplay";
import LoadingSpinner from "../components/LoadingSpinner";
import "./GenerateRecipe.css";

const GenerateRecipe = () => {

  const [uploadedImage, setUploadedImage] = useState(null);
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleImageUpload = (file) => {
    setUploadedImage(URL.createObjectURL(file));
    setRecipe(null);
    setError(null);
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

          <div className="upload-wrapper">

            <FileUpload
              onFileSelect={handleImageUpload}
              uploadedImage={uploadedImage}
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
          Upload ingredients or food images to generate recipes instantly.
        </span>
      </footer>

    </div>
  );
};

export default GenerateRecipe;