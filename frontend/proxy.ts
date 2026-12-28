import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const token = request.cookies.get('access_token')?.value;
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/practice') ||
    pathname.startsWith('/lesson') ||
    pathname.startsWith('/admin') ||
    pathname.startsWith('/simulator')
  ) {
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  if (pathname === '/login' && token && !request.nextUrl.searchParams.get('expired')) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/practice/:path*',
    '/lesson/:path*',
    '/admin/:path*',
    '/simulator/:path*',
    '/login',
  ],
};
