// SessionProvider.tsx
'use client';

import { SessionProvider } from "next-auth/react";
import { ReactNode } from "react";
import { Session } from "next-auth";

interface HandleSessionProviderProps {
    children: ReactNode;
    session?: Session | null;  // Make session optional
}

export default function HandleSessionProvider({
    children,
    session
}: HandleSessionProviderProps) {
    return (
        <SessionProvider session={session}>
            {children}
        </SessionProvider>
    )
}