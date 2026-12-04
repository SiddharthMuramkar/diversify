import { getSignInUrl, getSignUpUrl } from '@workos-inc/authkit-nextjs';
import { type NextRequest, NextResponse } from 'next/server';
import { hasAuthConfiguration } from '@/lib/auth-config';

export async function GET(request: NextRequest) {
  if (!hasAuthConfiguration()) return new Response('Sign-in is currently unavailable.', { status: 503 });
  const shouldSignUp = request.nextUrl.searchParams.get('mode') === 'signup';
  const url = shouldSignUp ? await getSignUpUrl() : await getSignInUrl();
  return NextResponse.redirect(url);
}
