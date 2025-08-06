import prisma from "@/lib/prisma";
import { NextResponse, NextRequest } from "next/server";
import bcrypt from "bcryptjs";
export async function GET() {
    const s = await prisma.user.findMany({
        where: {
            id: "cmdo6ve4400002m0vb6x8j8kc"
        },
        include: {
            roles: true,
        },
    })
    return NextResponse.json({ messge: "hello", data: s })
}

export async function POST(req: NextRequest, res: NextResponse) {
    try {
        const data = await req.json();
        const requiredFields = [
            "email",
            "password",
        ];
        for (const field of requiredFields) {
            if (!data[field]) {
                return NextResponse.json({ error: `${field} is required.` }, { status: 400 });
            }
        }
        const hashedPassword = await bcrypt.hash(data.password, 10);
        const bodyData = {
            email: data.email,
            password: hashedPassword
        };

        const rs = await prisma.user.create({
            data: bodyData
        })
        if (!rs) {
            return NextResponse.json({ message: "Failed to create new User" }, { status: 500 });
        }
        return NextResponse.json({ message: "User Created Successfully" }, { status: 200 })

    } catch (error) {
        console.error("Error in POST /register_user:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }

}