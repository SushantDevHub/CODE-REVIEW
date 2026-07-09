const express = require("express");
const router = express.Router();
const aicontroller = require("../controller/ai.controller");

router.get("/get-response", aicontroller.getResponse);

    if (!prompt) {
        return res.status(400).json({ error: "Prompt is missing" });
    }



module.exports = router;