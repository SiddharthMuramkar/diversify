import { authkitProxy } from '@workos-inc/authkit-nextjs';
import { type NextFetchEvent, type NextRequest, NextResponse } from 'next/server';
import { hasAuthConfiguration } from '@/lib/auth-config';

const workos = authkitProxy();

export default function proxy(request: NextRequest, event: NextFetchEvent) {
  return hasAuthConfiguration() ? workos(request, event) : NextResponse.next();
}

export const config = { matcher: ['/', '/api/progress/:path*', '/api/tutor'] };
