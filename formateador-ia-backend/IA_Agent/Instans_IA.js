process.loadEnvFile()

import { GoogleGenAI } from "@google/genai";

const Client = new GoogleGenAI({
  apiKey: process.env.API_GEMINI_IA,
  httpOptions: { apiVersion: "v1beta"}
});

export default Client;