import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);


const interaction = await ai.interactions.create({
  model: "gemini-3.5-flash",
  input: "Explain how AI works in a few words",
});

console.log(interaction.output_text);

async function generateContent(prompt) {
    const result = await ai.models.generateContent(prompt);
    return result.responseId.text();
}

module.exports = generateContent;