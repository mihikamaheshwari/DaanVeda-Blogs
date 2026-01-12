import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Define protected admin routes
const protectedPaths = ['/admin'];

export function middleware(request: NextRequest) {
  // Check if the current path starts with any protected path
  const isProtectedPath = protectedPaths.some(path => 
    request.nextUrl.pathname.startsWith(path)
  );

  // Don't protect the login page itself
  if (request.nextUrl.pathname === '/admin/login') {
    return NextResponse.next();
  }

  if (isProtectedPath) {
    // Check for admin session cookie
    const adminSession = request.cookies.get('admin-session')?.value;
    
    if (!adminSession || adminSession !== 'authenticated') {
      // Redirect to admin login page
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  return NextResponse.next();
}

// Configure which paths the middleware runs on
export const config = {
  matcher: ['/admin/:path*']
};