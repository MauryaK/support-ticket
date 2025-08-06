"use server";
import prisma from "@/lib/prisma";
async function ValidateUserCredentials(email: string, password: string): Promise<boolean> {
    const user = await prisma.user.findUnique({
        where: { email },
    });
    return user !== null && user.password === password;
}
export default async function LoginController({ email, password }: { email: string; password: string }) {
    const isValid = await ValidateUserCredentials(email, password);
    // Role-based access control can be added here
    // For example, checking if the user has admin privileges
    if (!isValid) {
        return { status: 401, message: "Invalid email or password" };
    }
    const userType = await prisma.user.findUnique({
        where: { email },
        select: { roles: true },
    });
    // if (!userType?.roles.some(role => role.name === 'Admin')) {
    //     return { status: 403, message: "Access denied. Admins only." };
    // }
    if (isValid) {
        return { status: 200, message: "Login successful", user: { email, roles: userType?.roles } };
    } else {
        return { status: 401, message: "Invalid email or password" };
    }
}