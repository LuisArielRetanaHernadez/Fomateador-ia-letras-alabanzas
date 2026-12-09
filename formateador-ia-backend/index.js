import express from "express";

import routerMusic from "./src/Routes/music.js";

import { centralErrorHandler } from "./src/middlewares/centralError.js";

import { runAgentSetup } from "./IA_Agent/IA_Agent.js";



const app = express();

app.use(express.json());

// Routers

app.use("/api/music", routerMusic);

app.use(centralErrorHandler)
const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {
    console.log(`Server is running on port ${PORT}`);
    await runAgentSetup()
});

export default app;