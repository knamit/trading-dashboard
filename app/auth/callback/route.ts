import { NextResponse } from 'next/server'
// The client you created from the Server-Side Auth instructions
import { createClient } from '@/utils/supabase/server'
import { createSession } from '@/src/services/session'
import { date } from 'drizzle-orm/mysql-core'
import { createNewUser } from '@/src/services/users'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  // if "next" is in param, use it as the redirect URL
  let next = searchParams.get('next') ?? '/'
  if (!next.startsWith('/')) {
    // if "next" is not a relative URL, use the default
    next = '/'
  }

  if (code) {
    const supabase = await createClient()
    const { error, data } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
        let expiresAt: Date | undefined;
        if (data.session?.expires_at) {
          expiresAt = new Date(data.session.expires_at * 1000)
        }

        if (data.user) {
          // Check if the user already exists in your database
					const { id: userId } = await createNewUser({
						id: data.user?.id,
						email: data.user?.email,
					});

					await createSession(userId, expiresAt)

        }
			

      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  // return the user to an error page with instructions
  return NextResponse.redirect(`${origin}/auth/auth-code-error`)
}