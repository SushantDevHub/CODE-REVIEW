 const express = require("express");
 const airoutes = require("./routes/ai.routes");
require("dotenv").config(); // ✅ IMPORTANT (missing in your code)
 
const { GoogleGenAI } = require("@google/genai");

const app = express();

// Middleware (MUST be before routes)
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Test route
app.get("/", (req, res) => {
  res.send("Server is running");
});
app.use('/ai', airoutes);
// Gemini API route
app.post("/generate", async (req, res) => {
  try {
    console.log("BODY RECEIVED:", req.body);
    

    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({
        error: "Prompt is missing"
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    res.json({
      response: response.text,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: err.message,
    });
  }
});

module.exports = app;
// Tested Gemini API successfully