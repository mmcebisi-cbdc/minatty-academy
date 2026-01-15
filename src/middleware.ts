import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const token = request.cookies.get('token')?.value;
    const { pathname } = request.nextUrl;

    // Paths requiring authentication
    const protectedPaths = ['/dashboard', '/profile', '/learn'];
    const isProtected = protectedPaths.some((path) => pathname.startsWith(path));

    // Paths reserved for guests (login/register)
    const authPaths = ['/login', '/register', '/enrol'];
    const isAuthPath = authPaths.some((path) => pathname.startsWith(path));

    if (isProtected) {
        if (!token) {
            const url = new URL('/login', request.url);
            url.searchParams.set('callbackUrl', pathname);
            return NextResponse.redirect(url);
        }
    }

    // Redirect authenticated users away from login pages
    if (isAuthPath && token) {
        // We should decode token to know role, but we can't efficiently decode JWT in middleware 
        // without external libs in Edge runtime (jose). 
        // For now, redirect to default dashboard.
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*', '/profile/:path*', '/learn/:path*', '/login', '/register', '/enrol'],
};
