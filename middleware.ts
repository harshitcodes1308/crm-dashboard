import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;

    // Public paths that don't require authentication
    const publicPaths = ['/login', '/api/auth', '/api/trpc'];
    const isPublicPath = publicPaths.some((path) => pathname.startsWith(path));

    // Check if user is authenticated via auth_token cookie
    const authToken = req.cookies.get('auth_token')?.value;
    const isAuthenticated = !!authToken;

    // If not authenticated and trying to access protected route
    if (!isAuthenticated && !isPublicPath) {
        const loginUrl = new URL('/login', req.url);
        return NextResponse.redirect(loginUrl);
    }

    // If authenticated and trying to access login page, redirect to dashboard
    if (isAuthenticated && pathname === '/login') {
        const dashboardUrl = new URL('/', req.url);
        return NextResponse.redirect(dashboardUrl);
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - public files (images, etc)
         */
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
};
