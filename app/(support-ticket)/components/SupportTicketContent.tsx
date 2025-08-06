'use client'
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { SupportDataTable } from "../components/Data-table";
import RaiseTicketForm from "../components/RaiseTicketForm";
import { useSupportTab } from "../context/SupportTabContext";
import UserNav from "../components/UserNav";

interface SupportTicketContentProps {
    name: string;
}

export default function SupportTicketContent({ name }: SupportTicketContentProps) {
    const { activeTab, setActiveTab } = useSupportTab();
    return (
        <Card className="px-6 relative">
            <div className="absolute right-1.5 top-1.5"><UserNav /></div>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList>
                    <TabsTrigger className='data-[state=active]:bg-blue-500 data-[state=active]:text-white px-6 py-3.5' value="1">SR Status</TabsTrigger>
                    {name === "Admin" ? <TabsTrigger className='data-[state=active]:bg-blue-500 data-[state=active]:text-white px-6 py-3.5' value="2">Raise SR</TabsTrigger> : null}

                </TabsList>
                <Separator />
                <TabsContent value="1" key="SR-Status"><SupportDataTable /></TabsContent>
                {name === "Admin" ? <TabsContent value="2" key="Raise-SR"><RaiseTicketForm /></TabsContent> : null}
            </Tabs>
        </Card>
    );
}