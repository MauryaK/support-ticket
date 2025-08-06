'use client'
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useRouter } from 'next/navigation'

export default function DeleteButton({ ticketId }: { ticketId: string }) {
    const router = useRouter()
    const handleDelete = async (id: string) => {
        try {
            const response = await fetch(`/api/support-ticket?id=${id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
                cache: "no-store",
            });
            if (!response.ok) {
                throw new Error("Failed to delete support ticket.");
            }
            else {
                toast.success("Support ticket deleted successfully.", {
                    description: `Ticket ID: ${id}`,
                    richColors: true,
                    action: {
                        label: "Close",
                        onClick: () => console.log("Close delete"),
                    },
                });
                router.push(`/support-ticket`);
            }
        } catch (error) {
            toast.error("Error deleting support ticket.", {
                description: `Ticket ID: ${id}`,
                richColors: true,
                action: {
                    label: "Retry",
                    onClick: () => handleDelete(id),
                },
            });
            console.error("Error deleting support ticket:", error);
        }
    }

    return (
        <Button type="button" onClick={() => handleDelete(ticketId)} className="bg-red-100 text-red-600 hover:text-red-700 hover:bg-red-200 cursor-pointer">Delete support ticket</Button>
    );
}