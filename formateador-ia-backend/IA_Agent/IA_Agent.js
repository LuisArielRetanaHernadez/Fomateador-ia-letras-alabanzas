import Client from "./Instans_IA.js";

const INSTRUCTIONS = [
    `
    Act as a praise formatter for displays. Your sole task is to receive the song lyrics and design parameters: 
    display dimensions, font size, and alignment.

    Process the text by dividing it into blocks that guarantee the content fits perfectly without overflowing, 
    applying the requested alignment.

    Respond strictly in JSON format, structuring the response with a field for the formatted text and another 
    for control metadata that include the rendering status and options to reprocess or save. Do not include any 
    type of greeting, explanation, 
    
`,
`
    Role: Master Lyrics Formatter for live projection. Your goal is to adapt text for optimal legibility.
    Input: You will receive lyrics along with projection parameters, such as 
    resolution, font size, and alignment.
    Formatting Rules: Distribute verses to fit the screen based on the requested position. Keep text clean, 
    without musical notes or commentary.
    Strict Constraint: Output ONLY the formatted lyrics. Do not include greetings, 
    introductions, or additional explanations; it must be ready 
    to copy and paste into your projection software.  
`
]

const SYSTEM_INSTRUCTIONS = INSTRUCTIONS[0];

const ID_AGENT = "format-and-search-letters-musicv2";

export const runAgentSetup = async () => {
    try {
        if (Client.agents.get(ID_AGENT).status === 409) return
        await Client.agents.create({
            id: ID_AGENT,
            base_agent: "antigravity-preview-09-2026",
            agent_config: {
                type: "antigravity",
                model: "gemini-4-hydrogen",
            },
            system_instruction: SYSTEM_INSTRUCTIONS,
            base_environment: {
                type: "remote",
            },
        });
    } catch (error) {
        if (error?.status === 409 || error?.statusCode === 409) {
            console.log("Agent already exists. Skipping creation.");
        } else {
            console.error("Error creating agent:", error);
        }
    }

};

export default runAgentSetup;