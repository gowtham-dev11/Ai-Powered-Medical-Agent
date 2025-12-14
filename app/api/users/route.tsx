import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/config/index";
import { usersTable } from "@/config/schema";
import { eq } from "drizzle-orm";
import { NextRequest,NextResponse } from "next/server";
export async function POST(req: NextRequest) {
    const user = await currentUser();
    try {
        //@ts-ignore

        const users=await db.select().from(usersTable).where(eq(usersTable.email,user?.primaryEmailAddress?.emailAddress));
        if(users.length===0){
            //@ts-ignore
            const result=await db.insert(usersTable).values({
                name:user?.fullName!,
                email:user?.primaryEmailAddress?.emailAddress!,

        // @ts-ignore
        }).returning({ usersTable })
        return NextResponse.json(result[0]?.usersTable);
    }
    return NextResponse.json(users[0]);
    }
    catch (error) {
        return NextResponse.json(error);

}
}
