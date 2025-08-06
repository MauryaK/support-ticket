// route.ts
import NextAuth, { AuthOptions, User } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

interface CustomUser extends User {
    id: string;
    email: string;
    role: string; // Add role to the interface
}

export const authOptions: AuthOptions = {
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                email: { label: "Email", type: "text", placeholder: "your-email@example.com" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                try {
                    if (!credentials?.email || !credentials?.password) {
                        throw new Error('Email and password are required');
                    }

                    const user = await prisma.user.findUnique({
                        where: { email: credentials.email },
                        include: {
                            roles: true,
                        },
                    });

                    if (!user || !user.password || !user.roles?.[0]) {
                        throw new Error('Invalid email or password');
                    }

                    const isValidPassword = await bcrypt.compare(
                        credentials.password,
                        user.password
                    );

                    if (!isValidPassword) {
                        throw new Error('Invalid email or password');
                    }

                    return {
                        id: user.id,
                        email: user.email,
                        name: user.id || undefined,
                        role: user.roles[0].name // Include role in the returned user object
                    } as CustomUser;

                } catch (error) {
                    if (error instanceof PrismaClientKnownRequestError) {
                        console.error('Database error:', error.message);
                        throw new Error('Authentication failed due to database error');
                    }
                    throw error;
                }
            }
        })
    ],
    pages: {
        signIn: '/',
        error: '/',
    },
    session: {
        strategy: "jwt",
        maxAge: 30 * 24 * 60 * 60, // 30 days
    },
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
                token.email = user.email as string;
                token.role = (user as CustomUser).role; // Include role in the token
            }
            return token;
        },
        async session({ session, token }) {
            if (token && session.user) {
                session.user.id = token.id as string;
                session.user.email = token.email as string;
                session.user.role = token.role as string; // Add role to the session
            }
            return session;
        },
    },
    secret: process.env.NEXTAUTH_SECRET,
    debug: process.env.NODE_ENV === 'development',
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };