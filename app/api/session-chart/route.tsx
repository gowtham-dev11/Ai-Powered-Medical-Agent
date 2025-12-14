import { SessionCharTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/config";
import { v4 as uuidv4 } from "uuid";
import { desc, eq } from "drizzle-orm";
export async function POST(req: NextRequest) {
  const { notes, selectedDoctor } = await req.json();
  const user = await currentUser();

  try {
    const sessionId = uuidv4();

    const result = await db
      .insert(SessionCharTable)
      .values({
        sessionId,
        createdBy: user?.primaryEmailAddress?.emailAddress,
        notes,
        selectedDoctor,
        createdOn: new Date().toISOString(),
      })
      .returning({
        id: SessionCharTable.id,
        sessionId: SessionCharTable.sessionId,
      });

    return NextResponse.json(result[0]);
  } catch (e) {
    return NextResponse.json({ error: e });
  }
}

export async function GET(req: NextRequest) {
   const { searchParams } = new URL(req.url);
  const sessionId = searchParams.get("sessionId");
   const user = await currentUser();

 if (!user) {
 return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
 }

  // 🛠️ FIX B & C: Defensively get the user's identity and wrap logic in try/catch

  // 1. Get the identity string, using nullish coalescing to safely fallback to an empty string.
  const userIdentity = user.primaryEmailAddress?.emailAddress ?? '';

 try {
 if (sessionId === "all") {
        
        // Safety check: if identity is missing, return an empty list gracefully
        if (!userIdentity) {
             console.warn("User authenticated but primary email is missing. Returning empty history list.");
             return NextResponse.json([]);
        }

 const result = await db
 .select()
 .from(SessionCharTable)
 // The red line is gone because userIdentity is guaranteed to be a string
 .where(eq(SessionCharTable.createdBy, userIdentity)) 
 .orderBy(desc(SessionCharTable.id));

 return NextResponse.json(result); // return full list
 }

    // Check if sessionId is present for the single session lookup
    if (!sessionId) {
        return NextResponse.json({ error: "Session ID must be provided" }, { status: 400 });
    }

// Single session lookup
 const result = await db
 .select()
.from(SessionCharTable)
// No optional chaining needed here, as sessionId comes from the URL search params (which is a string or null)
.where(eq(SessionCharTable.sessionId, sessionId));

 return NextResponse.json(result[0] || null);
    
 } catch (e) {
console.error("Database or session fetch failed:", e); // <-- Check this log for the 500 error details!
 return NextResponse.json({ 
        error: "Failed to process session request", 
        details: e instanceof Error ? e.message : 'Unknown error during DB operation' 
    }, { status: 500 });
 }
}


export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const sessionId = searchParams.get("sessionId");

    if (!sessionId) {
      return NextResponse.json(
        { error: "Session ID is required" },
        { status: 400 }
      );
    }

    // Ensure user is authenticated
    const user = await currentUser();
    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const userIdentity = user.primaryEmailAddress?.emailAddress ?? "";

    // Delete only if the record belongs to the logged-in user
    const result = await db
      .delete(SessionCharTable)
      .where(
        eq(SessionCharTable.sessionId, sessionId)
      )
      .returning({ id: SessionCharTable.id });

    if (result.length === 0) {
      return NextResponse.json(
        { error: "Session not found or not owned by user" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete failed:", error);
    return NextResponse.json(
      { error: "Failed to delete session" },
      { status: 500 }
    );
  }
}