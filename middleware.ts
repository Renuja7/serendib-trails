import type { NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';

export async function middleware(request: NextRequest) {
  return updateSession(request);
}

// Only run where a session matters, so public pages stay fast and cacheable.
export const config = {
  matcher: [
    '/dashboard/:path*',
    '/admin/:path*',
    '/login',
    '/register',
    '/api/favorites',
    '/api/trips',
    '/api/reviews',
    '/api/admin/:path*',
  ],
};
