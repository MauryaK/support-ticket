import { PrismaClient, Prisma } from "../app/generated/prisma";

const prisma = new PrismaClient();

const ServiceRequestData: Prisma.ServiceRequestCreateInput[] = [
    {
        service_id: "svc_001",
        industry_id: "ind_001",
        industry_name: "Healthcare",
        issue_type: "Login Issues",
        description: "Unable to login to the patient portal system",
        contact_name: "John Smith",
        contact_number: "+15551234567",
        contact_info: "john.smith@healthcare.org",
        status: "complete"
    }
];
const RoleData: Prisma.RoleCreateInput[] = [
    {
        name: "Admin",
        permissions: ["create", "read", "update", "delete"]
    },
    {
        name: "User",
        permissions: ["read"]
    },
    {
        name: "Support",
        permissions: ["read", "update"]
    },
    {
        name: "Manager",
        permissions: ["read", "update", "delete"]
    }
];

const UserData: Prisma.UserCreateInput[] = [
    {
        email: "admin@vepolink.com",
        password: "password123",
        roles: {
            connect: [
                { name: "Admin" }
            ]
        },
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        email: "user@vepolink.com",
        password: "password123",
        roles: {
            connect: [
                { name: "User" }
            ]
        },
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        email: "support@vepolink.com",
        password: "password123",
        roles: {
            connect: [
                { name: "Support" }
            ]
        },
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        email: "manager@vepolink.com",
        password: "password123",
        roles: {
            connect: [
                { name: "Manager" }
            ]
        },
        createdAt: new Date(),
        updatedAt: new Date()
    }
];
export async function main() {
    for (const u of ServiceRequestData) {
        await prisma.serviceRequest.create({ data: u });
    }
    for (const u of RoleData) {
        await prisma.role.create({ data: u });
    }
    for (const u of UserData) {
        await prisma.user.create({ data: u });
    }
}

main();