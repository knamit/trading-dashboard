import "server-only";

import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { verify } from "crypto";
import { verifySession } from "./session";
import { cache } from "react";

export const createNewUser = async (
    params: {
        id: string;
        email: string;
        username: string;
        createdAt: Date;
    }
) => {

    return await db.transaction(async (tx) => {
        const [user] = await tx
            .select()
            .from(users)
            .where(eq(users.id, params.id));

        if (user) {
            return { id: user.id };

        }
    // If user does not exist, create a new user
       const [newUser] =  await tx
            .insert(users)
            .values(params)
            .returning({ id: users.id });

            return newUser;
    }); 
}

export const getUser = cache(async () => {
   const user = await verifySession();

   return await db
        .query.users.findFirst({
            where: eq(users.id, user.userId), 
        })
})