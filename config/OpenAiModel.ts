import OpenAI from "openai";

export const openai = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,   // ✅ correct
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/", // ✅ correct
});