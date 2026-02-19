import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import './FileUpload.css';
import { FiUploadCloud, FiX } from 'react-icons/fi';
import axios from 'axios';

const FileUpload = ({ onFileSelect, uploadedImage, onReset }) => {
  const [dragActive, setDragActive] = useState(false);
  const [ingredientsInput, setIngredientsInput] = useState("");
  const [recipe, setRecipe] = useState("");
  const [loading, setLoading] = useState(false);

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file && file.type.startsWith('image/')) {
      onFileSelect(file);
      setDragActive(false);
    }
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
    },
    multiple: false
  });

  const handleGenerate = async () => {
    if (!ingredientsInput.trim()) return;

    setLoading(true);
    setRecipe("");

    const ingredientsArray = ingredientsInput
      .split(",")
      .map((item) => item.trim());

    try {
      const res = await axios.post(
        "http://localhost:5000/api/generate-recipe",
        { ingredients: ingredientsArray }
      );

      setRecipe(res.data.recipe);
    } catch (error) {
      setRecipe("Error generating recipe.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="file-upload-container">
      {!uploadedImage ? (
        <div
          className={`upload-area ${dragActive || isDragActive ? 'drag-active' : ''}`}
          {...getRootProps()}
        >
          <input {...getInputProps()} />

          <div className="upload-icon">
            <FiUploadCloud size={60} />
          </div>

          <h3 className="upload-title">Drop your photo here</h3>
          <p className="upload-subtitle">or click to browse files</p>
          <p className="upload-formats">Supports: JPG, PNG, GIF, WEBP</p>

          {/* ===== Typing Section (Safe Click Area) ===== */}
          <div
            className="typing-section"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              type="text"
              placeholder="Or type ingredients (e.g. rice, egg, tomato)"
              value={ingredientsInput}
              onChange={(e) => setIngredientsInput(e.target.value)}
              className="typing-input"
            />

            <button
              className="generate-btn"
              onClick={(e) => {
                e.stopPropagation();
                handleGenerate();
              }}
              disabled={loading}
            >
              {loading ? "Generating..." : "Generate Recipe"}
            </button>
          </div>

          {recipe && (
            <div
              className="recipe-output"
              onClick={(e) => e.stopPropagation()}
            >
              <h3>Generated Recipe:</h3>
              <pre>{recipe}</pre>
            </div>
          )}
        </div>
      ) : (
        <div className="image-preview-container">
          <div className="preview-header">
            <h3>Selected Image</h3>
            <button className="reset-btn" onClick={onReset}>
              <FiX size={24} />
            </button>
          </div>

          <div className="image-preview">
            <img src={uploadedImage} alt="Uploaded ingredient" />
            <div className="preview-overlay">
              <p>Processing with AI...</p>
            </div>
          </div>

          <p className="preview-note">
            Our AI is analyzing your ingredients to create a recipe
          </p>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
