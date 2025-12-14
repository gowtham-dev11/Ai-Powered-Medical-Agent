import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { eq } from "drizzle-orm";
import { db } from "@/config";
import { SessionCharTable } from "@/config/schema";

// --- FIX 1: Correct Client Initialization for Gemini via OpenAI SDK ---
const client = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});


const REPORT_GEN_PROMPT=`you are a AI medical voice agent that just finished a voice conversation with a user , basied on docor AI agent info and Conversation between AI medical agent and user ,generate structed report following fileds

1- sessionId: a unique session identifier
2- agent: the medical specialist name (e.g., "General Physician AI")
3- user: name of the patient or "Anonymous" if not provided
4- timestamp: current date and time in ISO format
5- chiefComplaint: one-sentence summary of the main health concern
6- summary: a 2-3 sentence summary of the conversation, symptoms, and recommendations
7- symptoms: list of symptoms mentioned by the user
8- duration: how long the user has experienced the symptoms
9- severity: mild, moderate, or severe
10- medicationsMentioned: list of any medicines mentioned
11- recommendations: list of AI suggestions (e.g., rest, see a doctor)
The result must be returned in the following JSON format:
{
"sessionId": "string",
"agent": "string",
"user": "string",
"timestamp": "ISO Date string",
"chiefComplaint": "string",
"summary": "string",
"symptoms": ["symptom1", "symptom2"],
"duration": "string",
"severity": "string",
"medicationsMentioned": ["med1", "med2"],
"recommendations": ["rec1", "rec2"]
}
 Only valid fields should be included, and the response should contain nothing else.
`

export async function POST(req: NextRequest) {
  const body = await req.json();
  // Removed 'notes' from destructuring since it's not being sent or used correctly
  const { sessionId, sessionDetail, messages } = body; 

  try {
    // --- FIX 2: Removed the failing 'notes' check ---
    
    // Construct the input string for the AI
    const UserInput =
      "AI Doctor Agent Info: " +
      JSON.stringify(sessionDetail) +
      " Conversation: " +
      JSON.stringify(messages);

    const completion = await client.chat.completions.create({
      model: "gemini-2.5-flash", // Using the specific model name
      messages: [
        { role: "system", content: REPORT_GEN_PROMPT },
        { role: "user", content: UserInput },
      ],
    });

    const content = completion.choices[0].message.content ?? "";
    // Robust parsing: handles models that might wrap JSON in backticks
    const cleaned = content.replace(/```json/gi, "").replace(/```/g, "").trim();
    const parsed = JSON.parse(cleaned);

    // Update the database with the generated report and conversation messages
    await db.update(SessionCharTable)
      .set({
        report: parsed,
        conversation: messages,
      })
      .where(eq(SessionCharTable.sessionId, sessionId));

    // Return the generated report to the frontend
    return NextResponse.json(parsed);
  } catch (e) {
    console.error("Report generation error:", e);
    // Return a detailed error response
    return NextResponse.json(
      { error: "Failed to generate report", details: e instanceof Error ? e.message : String(e) },
      { status: 500 }
    );
  }
}
