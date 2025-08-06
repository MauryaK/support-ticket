"use client";
import { useRouter } from "next/navigation";
import { email, z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { signIn, SignInResponse } from 'next-auth/react';

export const LoginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});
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
import { useState } from "react";
import { Card } from "@/components/ui/card";
import LoginController from "@/action/LoginController";
import { toast } from "sonner";
export default function Home() {

  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<z.infer<typeof LoginSchema>>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  async function onSubmit(data: z.infer<typeof LoginSchema>) {
    setIsLoading(true);

    try {
      const result: SignInResponse | undefined = await signIn('credentials', {
        redirect: false,
        email: data.email,
        password: data.password,
      });

      if (!result) {
        toast.error("Login failed", {
          description: 'An unexpected error occurred. Please try again.',
          richColors: true,
          action: {
            label: "Close",
            onClick: () => console.log("Close login error"),
          },
        });
        return;
      }

      if (result.error) {
        toast.error("Login failed", {
          description: result.error,
          richColors: true,
          action: {
            label: "Close",
            onClick: () => console.log("Close login error"),
          },
        });
      } else {
        toast.success("Login successful", {
          description: "Welcome back!",
          richColors: true,
          action: {
            label: "Continue",
            onClick: () => console.log("Continue to dashboard"),
          },
        });
        router.push('/support-ticket');
      }
    } catch (error) {
      toast.error("Login failed", {
        description: "Something Grong Try again!",
        richColors: true,
        action: {
          label: "Close",
          onClick: () => console.log("Close login error"),
        },
      });
    }
    finally {
      setIsLoading(false);
    }




    // try {
    //   const response = await LoginController(data);
    //   console.log(response);
    //   if (response.status !== 200) {
    //     toast.error("Login failed", {
    //       description: response.message,
    //       richColors: true,
    //       action: {
    //         label: "Close",
    //         onClick: () => console.log("Close login error"),
    //       },
    //     });
    //   }
    //   else {
    //     toast.success("Login successful", {
    //       description: "Welcome back!",
    //       richColors: true,
    //       action: {
    //         label: "Continue",
    //         onClick: () => console.log("Continue to dashboard"),
    //       },
    //     });
    //     response.user && localStorage.setItem("user", JSON.stringify(response.user));
    //     response.user?.roles?.forEach(role => {
    //       if (role.name === 'Admin') {
    //         localStorage.setItem("isAdmin", "true");
    //         router.push("/support-ticket");
    //       }
    //     });
    //   }
    // } catch (error) {
    //   toast.error("Login failed", {
    //     description: "Please check your credentials and try again.",
    //     richColors: true,
    //     action: {
    //       label: "Retry",
    //       onClick: () => console.log("Retry login"),
    //     },
    //   });
    // } finally {
    //   setIsLoading(false);
    // }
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
                {isLoading ? "Logging in..." : "Login"}
              </Button>
            </form>
          </Form>
          <p className="mt-4 text-center text-gray-600 text-sm">
            © 2023 Service Request Portal. All rights reserved.
          </p>
        </Card>
      </div>
    </div>
  );
}
