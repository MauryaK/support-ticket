import prisma from "@/lib/prisma";
import SupportTicketContent from "../components/SupportTicketContent";
import { SupportTabProvider } from "../context/SupportTabContext";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
export default async function SupportTicket() {
    const session = await getServerSession(authOptions)
    const user = await prisma.user.findMany({
        where: {
            id: session?.user?.id
        },
        include: {
            roles: true,
        },
    });
    console.log("from client " + session?.user?.role)
    return (
        <>
            <SupportTabProvider>
                <SupportTicketContent name={user[0].roles[0].name} />
            </SupportTabProvider>
        </>
    );
}