import { NextResponse, type NextRequest } from 'next/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { createClient } from '@/lib/supabase/server';
import { safeNext } from '@/lib/utils';

/**
 * GET /auth/callback?code=...&next=/dashboard
 * Supabase sends people here after Google sign-in, email confirmation and password-reset links.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const code = searchParams.get('code');
  const next = safeNext(searchParams.get('next'));

  const target = request.nextUrl.clone();
  target.search = '';

  if (isSupabaseConfigured && code) {
    const { error } = await createClient().auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(new URL(next, request.nextUrl.origin));
    }
  }

  target.pathname = '/login';
  target.search = '?error=auth';
  return NextResponse.redirect(target);
}
