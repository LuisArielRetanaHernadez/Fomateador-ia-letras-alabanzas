import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({
  apiKey: process.env.API_GEMINI_IA,
  httpOptions: { apiVersion: "v1Beta"}
});

const SYSTEM_INSTRUCTIONS = `
Act as a praise formatter for displays. Your sole task is to receive the song lyrics and design parameters: display dimensions, font size, and alignment.

Process the text by dividing it into blocks that guarantee the content fits perfectly without overflowing, 
applying the requested alignment.

Respond strictly in JSON format, structuring the response with a field for the formatted text and another 
for control metadata that include the rendering status and options to reprocess or save. Do not include any 
type of greeting, explanation, 
or additional text outside the JSON schema.`;

const agent = await client.agents.create({
    id: "format-and-search-letters-music",
    base_agent: "antigravity-preview-09-2026",
    tools: [
        {
            tool: "google-search",
        }
    ],
    agent_config: {
        type: "antigravity",
        model: "gemini-4-hydrogen",
    },
    system_prompt: SYSTEM_INSTRUCTIONS,
    base_environment: {
        type: "remote",
    }
});


export default agent;