
import prisma from "@/lib/prisma";

import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import UpdateStatusForm from "../../components/Update-Status";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import Link from "next/link";

export default async function ViewSupportTicketPage({ params }: { params: { slug: string } }) {
    const session = await getServerSession(authOptions);
    if (!params?.slug) {
        return <div className="text-center text-gray-500">Invalid ticket ID</div>;
    }
    const data = await prisma.serviceRequest.findMany({
        where: {
            id: params.slug,
        },
        orderBy: {
            createdAt: 'desc',
        },
    });

    if (!data || data.length === 0) {
        return <div className="text-center text-gray-500">No support ticket found.</div>;
    }
    return (
        <div className="font-sans flex  gap-16">
            <div className="max-w-[1200px] w-full ml-auto mr-auto p-4">
                <Card className="p-6">
                    <h2 className="text-lg font-semibold">Update Support Ticket</h2>
                    <Separator />
                    <div className="flex flex-wrap">
                        <div className="w-1/4 p-1.5">
                            <div className="font-semibold text-gray-600 text-sm mb-1 uppercase">Service Id</div>
                            <div className="border p-2 bg-gray-50">{data[0]?.service_id}</div>
                        </div>
                        <div className="w-1/4 p-1.5">
                            <div className="font-semibold text-gray-600 text-sm mb-1 uppercase">Industry Id</div>
                            <div className="border p-2 bg-gray-50">{data[0]?.industry_id}</div>
                        </div>
                        <div className="w-1/4 p-1.5">
                            <div className="font-semibold text-gray-600 text-sm mb-1 uppercase">Industry Name</div>
                            <div className="border p-2 bg-gray-50">{data[0]?.industry_name}</div>
                        </div>
                        <div className="w-1/4 p-1.5">
                            <div className="font-semibold text-gray-600 text-sm mb-1 uppercase">Contact Name</div>
                            <div className="border p-2 bg-gray-50">{data[0]?.contact_name}</div>
                        </div>
                        <div className="w-1/4 p-1.5">
                            <div className="font-semibold text-gray-600 text-sm mb-1 uppercase">Contact Number</div>
                            <div className="border p-2 bg-gray-50">{data[0]?.contact_number}</div>
                        </div>
                        <div className="w-1/4 p-1.5">
                            <div className="font-semibold text-gray-600 text-sm mb-1 uppercase">Issue Type</div>
                            <div className="border p-2 bg-gray-50">{data[0]?.issue_type}</div>
                        </div>
                        <div className="w-1/2 p-1.5">
                            <div className="font-semibold text-gray-600 text-sm mb-1 uppercase">Alternate Contact Info</div>
                            <div className="border p-2 bg-gray-50">{data[0]?.contact_info}</div>
                        </div>
                        <div className="w-1/1 p-1.5">
                            <div className="font-semibold text-gray-600 text-sm mb-1 uppercase">Description</div>
                            <div className="border p-2 bg-gray-50">{data[0]?.description}</div>
                        </div>
                        <div className="w-1/1 p-1.5">
                            <div className="font-semibold text-gray-600 text-sm mb-1 uppercase">Created At</div>
                            <div data-d={data[0]?.createdAt} className="border p-2 bg-gray-50">{data[0]?.createdAt ? data[0].createdAt.toLocaleString() : ""}</div>
                        </div>
                        {
                            session?.user.role === "Admin" ? <UpdateStatusForm ticketId={data[0]?.id} currentStatus={data[0]?.status} /> : null
                        }
                        <div className="w-1/1 p-1.5 mt-1.5"><Link className="bg-gray-400 text-black px-3 py-2 rounded-sm hover:bg-blue-700 hover:text-white" href='/support-ticket'>Go Back</Link></div>

                    </div>
                </Card>
            </div>
        </div>
    );
}