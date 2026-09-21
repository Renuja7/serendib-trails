import type { UserRole } from '@/lib/constants';
import { createClient } from './server';

/** Returns the signed-in user and their role, or null when signed out. */
export async function getCurrentUserWithRole() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, role')
    .eq('id', user.id)
    .single();

  return {
    user,
    fullName: (profile?.full_name as string | null) ?? null,
    role: ((profile?.role as UserRole | undefined) ?? 'TRAVELLER') as UserRole,
  };
}

export function isStaff(role: UserRole) {
  return role === 'ADMIN' || role === 'CONTENT_EDITOR';
}
