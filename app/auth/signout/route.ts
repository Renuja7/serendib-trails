import { NextResponse, type NextRequest } from 'next/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { createClient } from '@/lib/supabase/server';

/** POST /auth/signout - ends the session and returns to the home page. */
export async function POST(request: NextRequest) {
  if (isSupabaseConfigured) {
    await createClient().auth.signOut();
  }
  const url = request.nextUrl.clone();
  url.pathname = '/';
  url.search = '';
  // 303 makes the browser follow with GET after a POST.
  return NextResponse.redirect(url, { status: 303 });
}
