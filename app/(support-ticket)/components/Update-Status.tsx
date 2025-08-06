"use client";
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { toast } from "sonner"
import { useRouter } from "next/navigation";
import {
    Form,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const StatusUpdate = z.object({
    status: z.string().min(1, "Status is required"),
});


export default function UpdateStatusForm({ ticketId, currentStatus }: { ticketId: string, currentStatus: string }) {
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const form = useForm<z.infer<typeof StatusUpdate>>({
        resolver: zodResolver(StatusUpdate),
        defaultValues: {
            status: currentStatus,
        },
    });
    const router = useRouter();

    async function onSubmit(data: z.infer<typeof StatusUpdate>) {
        setIsSubmitting(true);
        if (data.status === currentStatus) {
            toast.info("No changes made", {
                description: "The selected status is the same as the current status.",
                richColors: true,
                action: {
                    label: "Close",
                    onClick: () => console.log("Close no change"),
                },
            });
            setIsSubmitting(false);
            return;
        }
        const res = await fetch(`/api/support-ticket`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ id: ticketId, status: data.status }),
        });
        if (!res.ok) {
            console.error("Error updating status:", res.statusText);
            toast.error("Failed to update status. Please try again.", {
                description: "There was an error updating the support ticket status.",
                richColors: true,
                action: {
                    label: "Retry",
                    onClick: () => console.log("Retry status update"),
                },
            });
            return;
        }

        form.reset();
        toast.success("Status updated successfully", {
            description: "The support ticket status has been updated.",
            richColors: true,
            action: {
                label: "Close",
                onClick: () => console.log("Status update acknowledged"),
            },
        });
        router.push(`/support-ticket`);
        setIsSubmitting(false);
        // router.refresh(); // Uncomment if you want to refresh the page after updating status
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 flex flex-wrap w-full">
                <div className="w-1/4 p-1.5">
                    <FormField
                        control={form.control}
                        name="status"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Status</FormLabel>
                                <Select onValueChange={field.onChange} value={field.value}>
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="pending">Pending</SelectItem>
                                        <SelectItem value="complete">Complete</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                <div className="w-1/4 p-1.5">
                    <div className="font-semibold text-gray-600 text-sm mb-1 uppercase">&nbsp;</div>
                    <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Submitting..." : "Update Status"}</Button>

                </div>
            </form>
        </Form>
    );
}