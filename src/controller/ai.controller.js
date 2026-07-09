
const aiservice = require("../services/ai.service");


module.exports.getResponse = async (req, res) => {
    const prompt = req.query.prompt;    
    if (!prompt) {
        return res.status(400).json({ error: "Prompt is missing" });
    }
    const response = await aiservice.generateContent(prompt);
    res.send({ response });
}