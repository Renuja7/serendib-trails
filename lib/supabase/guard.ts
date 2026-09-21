import { NextResponse } from 'next/server';
import { isSupabaseConfigured } from './config';
import { getCurrentUserWithRole, isStaff } from './roles';

type Current = NonNullable<Awaited<ReturnType<typeof getCurrentUserWithRole>>>;

/**
 * Checks the caller for admin API routes.
 * 'staff' = ADMIN or CONTENT_EDITOR, 'admin' = ADMIN only.
 * (Row Level Security in the database enforces the same rules - this gives clean error messages.)
 */
export async function requireRole(
  level: 'staff' | 'admin',
): Promise<{ ok: true; current: Current } | { ok: false; response: NextResponse }> {
  if (!isSupabaseConfigured) {
    return { ok: false, response: NextResponse.json({ error: 'Supabase is not configured.' }, { status: 503 }) };
  }
  const current = await getCurrentUserWithRole();
  if (!current) {
    return { ok: false, response: NextResponse.json({ error: 'Sign in required.' }, { status: 401 }) };
  }
  const allowed = level === 'admin' ? current.role === 'ADMIN' : isStaff(current.role);
  if (!allowed) {
    return { ok: false, response: NextResponse.json({ error: 'You do not have permission to do that.' }, { status: 403 }) };
  }
  return { ok: true, current };
}
