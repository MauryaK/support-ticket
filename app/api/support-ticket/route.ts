import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
    const res = await prisma.serviceRequest.findMany();

    return NextResponse.json({ ...res });
}

export async function POST(req: NextRequest, res: NextResponse) {
    try {
        const body = await req.json();
        const requiredFields = [
            "service_id",
            "industry_id",
            "industry_name",
            "issue_type",
            "description",
            "contact_name",
            "contact_number",
            "contact_info"
        ];
        for (const field of requiredFields) {
            if (!body[field]) {
                return NextResponse.json({ error: `${field} is required.` }, { status: 400 });
            }
        }

        const bodyData = {
            service_id: body.service_id,
            industry_id: body.industry_id,
            industry_name: body.industry_name,
            issue_type: body.issue_type,
            description: body.description,
            contact_name: body.contact_name,
            contact_number: body.contact_number,
            contact_info: body.contact_info,
            status: "pending",
            createdAt: new Date(),
            updatedAt: new Date(),

        };

        const rs = await prisma.serviceRequest.create({ data: bodyData });
        if (!rs) {
            return NextResponse.json({ message: "Failed to create support ticket." }, { status: 500 });
        }
        return NextResponse.json({ message: "Support ticket created successfully.", data: rs }, { status: 201 });
    } catch (error) {
        console.error("Error in POST /support-ticket:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");
        if (!id) {
            return NextResponse.json({ error: "Ticket ID is required." }, { status: 400 });
        }
        await prisma.serviceRequest.delete({
            where: { id },
        });
        return NextResponse.json({ message: "Support ticket deleted successfully." }, { status: 200 });

    } catch (error) {
        console.error("Error in DELETE /support-ticket:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}


export async function PUT(req: NextRequest) {
    try {
        const body = await req.json();
        const { id, ...updateData } = body;

        if (!id) {
            return NextResponse.json({ error: "Ticket ID is required." }, { status: 400 });
        }

        const updatedTicket = await prisma.serviceRequest.update({
            where: { id },
            data: updateData,
        });

        return NextResponse.json({ message: "Support ticket updated successfully.", data: updatedTicket }, { status: 200 });
    } catch (error) {
        console.error("Error in PUT /support-ticket:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function PATCH(req: NextRequest) {
    try {
        const body = await req.json();
        const { id, status } = body;

        if (!id || !status) {
            return NextResponse.json({ error: "Ticket ID and status are required." }, { status: 400 });
        }

        const updatedTicket = await prisma.serviceRequest.update({
            where: { id },
            data: { status },
        });

        return NextResponse.json({ message: "Support ticket status updated successfully.", data: updatedTicket }, { status: 200 });
    } catch (error) {
        console.error("Error in PATCH /support-ticket:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}