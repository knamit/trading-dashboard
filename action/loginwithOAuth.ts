"use server";
import { createClient } from "@/utils/supabase/server"
import { redirect } from "next/navigation"

export async function loginWithOAuth(provider: "google") {
    const supabase = createClient()
    const { data } =  await (await supabase).auth.signInWithOAuth({
        provider,
        options: {
            redirectTo: `${process.env.APP_URL}/auth/callback`, // Adjust this URL to your callback endpoint
        },
    })
    if (data.url) {
        redirect(data.url) // use the redirect API for your server framework
    }
}

