"use server";
import prisma from "@/lib/prisma";

export default async function GetUserRoll(id: string) {
    const ss = await prisma.user.findMany({
        where: {
            id: id
        }
    })
    return ss
}