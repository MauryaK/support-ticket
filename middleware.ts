import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function middleware(request: NextRequest) {
    // `getToken` uses the JWT token secret from your NextAuth.js configuration.
    const sessionToken = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });

    if (!sessionToken) {
        return NextResponse.redirect(new URL('/', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/support-ticket/:path*', '/support-ticket']
};
