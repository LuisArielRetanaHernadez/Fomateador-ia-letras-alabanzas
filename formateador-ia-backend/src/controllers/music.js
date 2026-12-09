
import clientAgent from "../../IA_Agent/IA_Agent.js"
import { tryCatch } from "../utils/tryCatch.js";


export const formatearLyrics = tryCatch(async (req, res) => {
    const { lyrics, displayDimensions, fontSize, alignment } = req.body;

    console.log("Received request body:", req.body);

    const prompt = `
        ${lyrics}
        Display Dimensions: ${displayDimensions}
        Font Size: ${fontSize}
        Alignment: ${alignment}
    `;

    const response = await clientAgent.interactions.create({
        agent: "format-and-search-letters-musicv2",
        input: prompt,
        environment: "remote"

    }, {
        timeout: 300_000, // 60 seconds timeout
    })
    console.log("Response from agent:", response.output_text);

    if (!response || !response.output_text) {
        return res.status(500).json({ error: "Failed to format lyrics" });
    }

    return res.status(202).json({
        song: res.output_text
    })
    
})
