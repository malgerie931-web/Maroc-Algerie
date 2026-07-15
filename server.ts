import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "50mb" }));

// Lazy initializer for Gemini Client to prevent crash if key is missing on startup
let aiClient: GoogleGenAI | null = null;
function getAI(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required on the server.");
    }
    aiClient = new GoogleGenAI({ apiKey: key });
  }
  return aiClient;
}

// SECURE PROXY API FOR GEMINI CODE GENERATION
app.post("/api/gemini", async (req, res) => {
  try {
    const { prompt, existingCodeContext } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Missing prompt parameter" });
    }

    const ai = getAI();
    
    // Construct instructions to return structured JSON
    const systemInstruction = 
      "You are an expert full-stack developer specializing in modern React, Vite, and Tailwind CSS. " +
      "Your goal is to satisfy the user's request by writing clean, modular, and responsive code.\n\n" +
      "CRITICAL: You must return ONLY a JSON array of files. Each object in the array must contain 'name' " +
      "(the relative path of the file starting from 'src/', such as 'src/components/Todo.tsx' or 'src/App.tsx') " +
      "and 'content' (the complete source code of the file). Do not write any markdown blocks, do not explain the code, " +
      "and do not write any text outside of the raw valid JSON array. Do not use backticks or wrapping around the array.";

    const contentPrompt = existingCodeContext
      ? `Existing project files context:\n${JSON.stringify(existingCodeContext)}\n\nUser Request: ${prompt}\n\nGenerate the complete updated files as a JSON array.`
      : `User Request: ${prompt}\n\nGenerate the complete files for this request as a JSON array of file paths and file contents.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contentPrompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        temperature: 0.2
      }
    });

    const responseText = response.text || "";
    let files = [];
    try {
      files = JSON.parse(responseText.trim());
    } catch (e) {
      // Fallback if model wrapped in markdown blocks
      const cleanText = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
      files = JSON.parse(cleanText);
    }

    return res.json({ success: true, files: files });
  } catch (err: any) {
    console.error("Gemini API Error:", err);
    return res.status(500).json({ error: err.message || "Internal server error during code generation" });
  }
});

// VITE MIDDLEWARE SETUP
async function initVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

initVite();
