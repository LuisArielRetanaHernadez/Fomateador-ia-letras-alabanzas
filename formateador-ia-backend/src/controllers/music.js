
import ClientIA from "../../IA_Agent/Instans_IA.js"
import { InternalServerError } from "../utils/ManagerError.js";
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

    const response = await ClientIA.interactions.create({
        agent: "format-and-search-letters-musicv2",
        input: prompt,
        environment: "remote",
    }, {
        timeout: 300_000, // 60 seconds timeout
    })

    if (!response || !response.output_text) {
        throw new InternalServerError('Error Formater Lyrics')
    }

    res.status(200).json({ formattedLyrics: response.output_text });
    
})
