import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { AIDoctorAgents } from "@/shared/list";

const client = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

export async function POST(req: NextRequest) {
  try {
    const { notes } = await req.json();

    if (!notes) {
      return NextResponse.json(
        { error: "Notes are required" },
        { status: 400 }
      );
    }

    const completion = await client.chat.completions.create({
      model: "gemini-2.5-flash",
      messages: [
        {
          role: "system",
          content: `
You are a medical information assistant.
You can provide general educational information.
you can tell the user to consult a licensed medical professional.
Here are doctor categories: ${JSON.stringify(AIDoctorAgents)}
          `,
        },
        {
          role: "user",
          content: `
User Notes/Symptoms: ${notes}.
Based on this, suggest a list of relevant doctor categories.
Return JSON ONLY in this format:

{
  "doctors": ["category1", "category2"]
}
          `,
        },
      ],
    });

    // ✅ Extract content safely
    const content = completion.choices[0].message.content ?? "";

    // ✅ Clean code fences if present
    const cleaned = content
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    // ✅ Parse JSON safely
    const parsed = JSON.parse(cleaned);

    return NextResponse.json(parsed);
  } catch (e) {
    console.error("API Error:", e);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}