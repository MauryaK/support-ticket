
'use client';

import { email, z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useState } from "react";


// Form Schema
export const RegistrationSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters long"),
})
export default function UserRegistration() {
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const form = useForm<z.infer<typeof RegistrationSchema>>({
        resolver: zodResolver(RegistrationSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });
    async function onSubmit(data: z.infer<typeof RegistrationSchema>) {
        setIsLoading(true);
        try {
            const res = await fetch("http://localhost:3000/api/register_user", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            })
            if (!res.ok) {
                toast.error("Something Wrong", {
                    description: "Error Creating New User.",
                    richColors: true,
                    action: {
                        label: "Close",
                        onClick: () => console.log("Close"),
                    },
                });
            }
            else {
                toast.success("Success", {
                    description: "Creating New User Successfully.",
                    richColors: true,
                    action: {
                        label: "Close",
                        onClick: () => console.log("Close"),
                    },
                });
                router.push('/')
            }

        } catch (error) {
            toast.error("Something Wrong", {
                description: "We facing Some Issue Please Try Again!",
                richColors: true,
                action: {
                    label: "Close",
                    onClick: () => console.log("Close"),
                },
            });
        }
        finally {
            setIsLoading(false)
        }
    }
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-top-100 bg-gradient-to-b from-slate-800 to-slate-700  p-6">
            <div className="w-[380px]">
                <Card className="p-6">
                    <h1 className="text-2xl font-bold text-black text-center mb-2">Welcome to the Service Request Portal</h1>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email</FormLabel>
                                        <FormControl>
                                            <Input type="email" placeholder="Enter your email" {...field} className="h-[42px]" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="password"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Password</FormLabel>
                                        <FormControl>
                                            <Input type="password" placeholder="Enter your password" {...field} className="h-[42px]" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit" className="w-full h-[42px] cursor-pointer" disabled={isLoading}>
                                {isLoading ? "Logging in..." : "Sign Up"}
                            </Button>
                        </form>
                    </Form>
                    <p className="mt-4 text-center text-gray-600 text-sm">
                        © 2023 Service Request Portal. All rights reserved.
                    </p>
                </Card>
            </div>
        </div>
    )
}