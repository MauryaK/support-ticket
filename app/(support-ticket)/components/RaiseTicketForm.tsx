"use client";
import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button";
import { toast } from "sonner"
import { useSupportTab } from "../context/SupportTabContext";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea";
const RaiseTicketFormSchema = z.object({
    service_id: z.string().min(1, "Service is required"),
    industry_id: z.string().min(1, "Industry is required"),
    industry_name: z.string().min(1, "Industry is required"),
    issue_type: z.string().min(1, "Issue type is required"),
    description: z.string().min(1, "Description is required"),
    contact_name: z.string().min(1, "Contact name is required"),
    contact_number: z.string().min(1, "Contact number is required"),
    contact_info: z.string().min(1, "Contact information is required"),
});
export default function RaiseTicketForm() {
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const { setActiveTab } = useSupportTab();
    const form = useForm<z.infer<typeof RaiseTicketFormSchema>>({
        resolver: zodResolver(RaiseTicketFormSchema),
        defaultValues: {
            service_id: "service_123",
            industry_id: "industry_456",
            industry_name: "Manufacturing",
            contact_name: "John Doe",
            contact_number: "123-456-7890",
            issue_type: "",
            description: "",
            contact_info: "",
        },

    })
    async function onSubmit(values: z.infer<typeof RaiseTicketFormSchema>) {
        setIsSubmitting(true);
        const res = await fetch("/api/support-ticket", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(values),
        });
        if (!res.ok) {

            console.error("Error submitting form:", res.statusText);
            toast.error("Notification", {
                description: "Error submitting form. Please try again.",
                richColors: true,
                action: {
                    label: "Retry",
                    onClick: () => console.log("Retry submission"),
                },
            })
        }
        else {
            toast.success("Notification", {
                description: "Support ticket submitted successfully!",
                richColors: true,
                action: {
                    label: "Success",
                    onClick: () => console.log("Close"),
                },
            })
            setActiveTab("1")
            form.reset();
            setIsSubmitting(false);
        }

    }
    return (
        <div className="font-sans flex  gap-16">
            <div className="max-w-[1200px] w-full ml-auto mr-auto p-4">
                <h2 className="text-lg font-semibold mb-4">Raise Support Ticket</h2>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <div className="flex flex-wrap">
                            <div className="w-1/3 px-1.5 mb-6">
                                <FormField
                                    control={form.control}
                                    name="service_id"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Service ID</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Service ID" {...field} disabled readOnly />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                /></div>
                            <div className="w-1/3 px-1.5 mb-6">
                                <FormField
                                    control={form.control}
                                    name="industry_id"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Industry ID</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Industry ID" {...field} disabled readOnly />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <div className="w-1/3 px-1.5 mb-6">
                                <FormField
                                    control={form.control}
                                    name="industry_name"  // Changed from industry_id
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Industry Name</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Industry Name" {...field} disabled readOnly />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <div className="w-1/3 px-1.5 mb-6">
                                <FormField
                                    control={form.control}
                                    name="contact_name"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Contact Person Name</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Contact Person Name" {...field} disabled readOnly />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <div className="w-1/3 px-1.5 mb-6">
                                <FormField
                                    control={form.control}
                                    name="contact_number"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Contact Person Number</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Contact Person Number" {...field} disabled readOnly />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <div className="w-1/3 px-1.5 mb-6">
                                <FormField
                                    control={form.control}
                                    name="issue_type"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Issue Type</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl className="w-full">
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select an issue type" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    <SelectItem value="Analyzer">Analyzer</SelectItem>
                                                    <SelectItem value="Calibration">Calibration</SelectItem>
                                                    <SelectItem value="Construction">Construction</SelectItem>
                                                    <SelectItem value="Network Device">Network Device</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <div className="w-1/3 px-1.5 mb-6">
                                <FormField
                                    control={form.control}
                                    name="description"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Description</FormLabel>
                                            <FormControl>
                                                <Textarea placeholder="Describe your issue" {...field} />
                                            </FormControl>
                                            <FormDescription>
                                                Provide a detailed description of the issue.
                                            </FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <div className="w-1/3 px-1.5 mb-6">
                                <FormField
                                    control={form.control}
                                    name="contact_info"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Contact Information</FormLabel>
                                            <FormControl>
                                                <Textarea placeholder="Your contact info" {...field} />
                                            </FormControl>
                                            <FormDescription>
                                                Provide your contact information for follow-up.
                                            </FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                        </div>
                        <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Submitting..." : "Submit"}</Button>
                    </form>
                </Form>
            </div>
        </div>
    );
}