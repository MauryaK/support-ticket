import { Card } from "@/components/ui/card";
import { SupportDataTable } from "../../components/Data-table";

export default function SupportTicketListingPage() {
    return (
        <Card className="px-6">
            <h1>Support Ticket Listing</h1>
            <SupportDataTable />
            <p>Manage your support tickets efficiently.</p>
        </Card>
    );
}
