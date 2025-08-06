import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Image from "next/image"
import Link from "next/link"

export default function UserNav() {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger className="w-[45px] h-[45px] flex flex-col items-center justify-center bg-gray-100 border-0 rounded-4xl cursor-pointer"><Image src="/dots.png" width={20} height={20} alt="nav" /></DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem><Link href='change-password'>Change Password</Link></DropdownMenuItem>
                <DropdownMenuItem><Link href="/logout">Log Out</Link></DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}