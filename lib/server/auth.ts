import { withAuth } from '@workos-inc/authkit-nextjs';
import { hasAuthConfiguration } from '@/lib/auth-config';

export function isLocalLesson() {
  return process.env.NODE_ENV === 'development' && !hasAuthConfiguration();
}

export async function getViewer() {
  if (!hasAuthConfiguration()) return null;
  const { user } = await withAuth();
  if (!user) return null;
  return { id: user.id, label: user.firstName || user.email };
}
