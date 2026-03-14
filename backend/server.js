require("dotenv").config();

// ================= DNS FIX =================
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
dns.setDefaultResultOrder("ipv4first");

// ================= IMPORTS =================
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const OpenAI = require("openai");

// ================= GROQ SETUP =================
const groq = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

// ================= APP SETUP =================
const app = express();
app.use(cors());
app.use(express.json());

// ================= LOGGER =================
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// ================= DATABASE =================
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => {
    console.error("❌ DB Error:", err.message);
    process.exit(1);
  });

// ================= USER MODEL (USERNAME BASED) =================
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

// ================= JWT MIDDLEWARE =================
const protect = async (req, res, next) => {
  if (req.headers.authorization?.startsWith("Bearer")) {
    try {
      const token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select("-password");
      return next();
    } catch (err) {
      console.error("JWT Error:", err.message);
      return res.status(401).json({ message: "Not authorized" });
    }
  }
  return res.status(401).json({ message: "No token provided" });
};

////////////////////////////////////////////////////
// 🔥 SUGGEST MEALS
////////////////////////////////////////////////////
app.post("/api/suggest-meals", protect, async (req, res) => {
  const { ingredients, filter } = req.body;

  if (!ingredients || !ingredients.length) {
    return res.status(400).json({ message: "No ingredients provided" });
  }

  let constraint = "";

  if (filter === "healthy")
    constraint = "Make the meals healthy with minimal oil.";
  if (filter === "quick")
    constraint = "Meals must take under 20 minutes.";
  if (filter === "onePan")
    constraint = "Meals must use only one pan.";

  const prompt = `
Suggest exactly 3 creative meal names using:
${ingredients.join(", ")}

Constraint:
${constraint}

Return ONLY valid JSON array:
["Meal 1", "Meal 2", "Meal 3"]

No explanation.
No markdown.
`;

  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.85,
      max_tokens: 400,
    });

    let text = completion.choices[0].message.content.trim();
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();

    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      return res.status(500).json({ message: "Invalid AI response" });
    }

    const suggestions = JSON.parse(jsonMatch[0]);
    res.json(suggestions);

  } catch (error) {
    console.error("Suggest Meals Error:", error.message);
    res.status(500).json({ message: "Failed to generate suggestions" });
  }
});

////////////////////////////////////////////////////
// 🔥 GENERATE DETAILED RECIPE
////////////////////////////////////////////////////
app.post("/api/generate-recipe", protect, async (req, res) => {
  const { selectedMeal, ingredients, filter } = req.body;

  if (!selectedMeal) {
    return res.status(400).json({ message: "No meal selected" });
  }

  let constraint = "";

  if (filter === "healthy")
    constraint = "- Make it healthy using minimal oil.\n";
  if (filter === "quick")
    constraint = "- Total cooking time must be under 20 minutes.\n";
  if (filter === "onePan")
    constraint = "- Use only one pan.\n";

  const prompt = `
Create a VERY detailed, professional cooking recipe for:
"${selectedMeal}"

Main ingredients:
${ingredients.join(", ")}

Constraints:
${constraint}

REQUIREMENTS:
- Minimum 10 detailed cooking steps
- Each step must be descriptive
- Include techniques and practical tips
- Make it sound like a premium cooking blog recipe

Return STRICTLY valid JSON only.
No markdown.
No explanations.

Format:
{
  "title": "",
  "prepTime": "",
  "cookTime": "",
  "servings": "",
  "ingredients": [],
  "instructions": [],
  "tips": ""
}
`;

  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.85,
      max_tokens: 1500,
    });

    let text = completion.choices[0].message.content.trim();
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return res.status(500).json({ message: "Invalid AI response" });
    }

    const recipe = JSON.parse(jsonMatch[0]);
    res.json(recipe);

  } catch (error) {
    console.error("Generate Recipe Error:", error.message);
    res.status(500).json({ message: "Recipe generation failed" });
  }
});

////////////////////////////////////////////////////
// 🔐 REGISTER (USERNAME BASED)
////////////////////////////////////////////////////
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, username, password } = req.body;

    if (!name || !username || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    const existingUser = await User.findOne({
      username: username.toLowerCase(),
    });

    if (existingUser) {
      return res.status(400).json({ message: "Username already taken" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      username: username.toLowerCase(),
      password: hashedPassword,
    });

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      token,
      user: {
        name: user.name,
        username: user.username,
      },
    });

  } catch (error) {
    console.error("Register Error:", error.message);
    res.status(500).json({ message: "Registration failed" });
  }
});

////////////////////////////////////////////////////
// 🔐 LOGIN (USERNAME BASED)
////////////////////////////////////////////////////
app.post("/api/auth/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({
      username: username.toLowerCase(),
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token,
      user: {
        name: user.name,
        username: user.username,
      },
    });

  } catch (error) {
    console.error("Login Error:", error.message);
    res.status(500).json({ message: "Login failed" });
  }
});

////////////////////////////////////////////////////
// START SERVER
////////////////////////////////////////////////////
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});