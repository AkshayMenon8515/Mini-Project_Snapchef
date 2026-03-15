import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import "./FileUpload.css";
import { FiUploadCloud, FiX } from "react-icons/fi";
import axios from "axios";

const FileUpload = ({ onFileSelect, uploadedImage, onReset }) => {
  const [ingredientsInput, setIngredientsInput] = useState("");
  const [selectedFilter, setSelectedFilter] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");


  const onDrop = useCallback(
    async (acceptedFiles) => {
      const file = acceptedFiles[0];
      if (file && file.type.startsWith("image/")) {

        if (!token) {
          alert("Please sign in first to use the AI ingredient scanner.");
          return;
        }
        
        onFileSelect(file);

        
        setLoading(true);
        const formData = new FormData();
        formData.append("image", file);

        try {
          // 3. Send image to our fake YOLOv8 API
          const res = await axios.post(
            "http://localhost:5000/api/detect-ingredients",
            formData,
            {
              headers: { 
                "Content-Type": "multipart/form-data",
                Authorization: `Bearer ${token}` 
              },
            }
          );

          // 4. Success! Auto-fill the text box with the detected ingredients
          setIngredientsInput(res.data.ingredients_string);
          
        } catch (error) {
          console.error(error.response?.data || error.message);
          alert("Failed to detect ingredients from image.");
        } finally {
          setLoading(false);
        }
      }
    },
    [onFileSelect, token]
  );

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    multiple: false,
    noClick: !!uploadedImage, // Disables clicking the dropzone if an image is already uploaded
  });

  const ingredientsArray = ingredientsInput
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  //////////////////////////////////////////////////
  // 🔥 HANDLE FILTER CLICK (GET 3 SUGGESTIONS)
  //////////////////////////////////////////////////
  const handleFilterClick = async (filterType) => {
    if (!ingredientsArray.length) {
      alert("Please enter ingredients first");
      return;
    }

    if (!token) {
      alert("Please login first");
      return;
    }

    setSelectedFilter(filterType);
    setLoading(true);
    setRecipe(null);
    setSuggestions([]);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/suggest-meals",
        {
          ingredients: ingredientsArray,
          filter: filterType,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setSuggestions(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert("Failed to get suggestions");
    } finally {
      setLoading(false);
    }
  };

  //////////////////////////////////////////////////
  // 🔥 HANDLE MEAL SELECT (GENERATE FULL RECIPE)
  //////////////////////////////////////////////////
  const handleMealSelect = async (mealTitle) => {
    if (!mealTitle) return;

    setLoading(true);
    setRecipe(null);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/generate-recipe",
        {
          selectedMeal: mealTitle,
          ingredients: ingredientsArray,
          filter: selectedFilter,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setRecipe(res.data);
      setSuggestions([]);
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert("Failed to generate recipe");
    } finally {
      setLoading(false);
    }
  };

  //////////////////////////////////////////////////
  // 🔥 NEW: HANDLE SAVE RECIPE
  //////////////////////////////////////////////////
  const handleSaveRecipe = async () => {
    if (!recipe) return;
    if (!token) {
      alert("Please login first to save this recipe.");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/saved-recipes",
        recipe, 
        {
          headers: { Authorization: `Bearer ${token}` }, 
        }
      );

      alert("Recipe saved successfully! You can view it in the Recipes tab.");
      
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert(error.response?.data?.message || "Failed to save recipe.");
    } finally {
      setLoading(false);
    }
  };

  //////////////////////////////////////////////////
  // 🧠 SAFE RENDER HELPERS
  //////////////////////////////////////////////////

  const renderIngredients = () => {
    if (!Array.isArray(recipe?.ingredients)) return null;
    return recipe.ingredients.map((item, i) => {
      if (typeof item === "string") return <li key={i}>{item}</li>;
      if (typeof item === "object" && item !== null) {
        return (
          <li key={i}>
            {item.quantity ? item.quantity + " " : ""}
            {item.unit ? item.unit + " " : ""}
            {item.name || ""}
          </li>
        );
      }
      return null;
    });
  };

  const renderInstructions = () => {
    if (!Array.isArray(recipe?.instructions)) return null;
    return recipe.instructions.map((step, i) => {
      if (typeof step === "string") return <li key={i}>{step}</li>;
      if (typeof step === "object" && step !== null) {
        return <li key={i}>{Object.values(step).join(" ")}</li>;
      }
      return null;
    });
  };

  //////////////////////////////////////////////////
  // UI
  //////////////////////////////////////////////////

  return (
    <div className="file-upload-container">
      
      {/* 1. TOP SECTION: Either Upload Box OR Image Preview */}
      {!uploadedImage ? (
        <div className="upload-area" {...getRootProps()}>
          <input {...getInputProps()} />
          <div className="upload-icon">
            <FiUploadCloud size={60} />
          </div>
          <h3 className="upload-title">Drop your photo here</h3>
          <p className="upload-subtitle">or click to browse files</p>
          <p className="upload-formats">Supports: JPG, PNG, GIF, WEBP</p>
        </div>
      ) : (
        <div className="image-preview-container">
          <div className="preview-header">
            <h3>Selected Image</h3>
            <button 
              className="reset-btn" 
              onClick={() => {
                onReset();
                setIngredientsInput(""); // Clear the text box when image is removed
              }}
            >
              <FiX size={24} />
            </button>
          </div>
          <div className="image-preview">
            <img src={uploadedImage} alt="Uploaded ingredient" />
          </div>
        </div>
      )}

      {/* 2. BOTTOM SECTION: Input & Buttons (Always visible so you can generate recipes!) */}
      <div className="typing-section">
        <input
          type="text"
          placeholder="Enter ingredients (e.g. rice, egg, tomato)"
          value={ingredientsInput}
          onChange={(e) => setIngredientsInput(e.target.value)}
          className="typing-input"
        />

        <div className="filter-buttons">
          <button
            className={selectedFilter === "healthy" ? "active" : ""}
            onClick={() => handleFilterClick("healthy")}
          >
            Healthy
          </button>
          <button
            className={selectedFilter === "quick" ? "active" : ""}
            onClick={() => handleFilterClick("quick")}
          >
            Quick
          </button>
          <button
            className={selectedFilter === "onePan" ? "active" : ""}
            onClick={() => handleFilterClick("onePan")}
          >
            One Pan
          </button>
        </div>
      </div>

      {/* 3. LOADING STATE */}
      {loading && <div className="loading-text">Loading...</div>}

      {/* 4. SUGGESTIONS GRID */}
      {suggestions.length > 0 && (
        <div className="suggestion-grid">
          {suggestions.map((meal, index) => (
            <div
              key={index}
              className="suggestion-card"
              onClick={() => handleMealSelect(meal)}
            >
              {meal}
            </div>
          ))}
        </div>
      )}

      {/* 5. FINAL RECIPE OUTPUT */}
      {recipe && (
        <div className="recipe-output">
          <h3>{recipe.title}</h3>
          <p><strong>Prep:</strong> {recipe.prepTime}</p>
          <p><strong>Cook:</strong> {recipe.cookTime}</p>
          <p><strong>Serves:</strong> {recipe.servings}</p>
          <h4>Ingredients:</h4>
          <ul>{renderIngredients()}</ul>
          <h4>Instructions:</h4>
          <ol>{renderInstructions()}</ol>
          {recipe.tips && (
            <>
              <h4>Tips:</h4>
              <p>
                {typeof recipe.tips === "string"
                  ? recipe.tips
                  : JSON.stringify(recipe.tips)}
              </p>
            </>
          )}

          {/* 🔥 NEW: SAVE RECIPE BUTTON */}
          <div className="save-container">
            <button className="save-recipe-btn" onClick={handleSaveRecipe}>
              Save Recipe to Collection
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUpload;