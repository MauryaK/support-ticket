// layout.tsx
import { getServerSession } from "next-auth";
import HandleSessionProvider from "./context/SessionProvider";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export default async function SupportTicketLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const session = await getServerSession(authOptions);

    return (
        <div className="support-ticket-layout bg-white">
            <HandleSessionProvider session={session}>
                <div className="font-sans flex min-h-screen gap-16">
                    <div className="max-w-[1200px] w-full ml-auto mr-auto p-4">
                        {children}
                    </div>
                </div>
            </HandleSessionProvider>
        </div>
    );
}