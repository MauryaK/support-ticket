"use client"

import * as React from "react";
import { useSession } from "next-auth/react";
import {
    ColumnDef,
    ColumnFiltersState,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    SortingState,
    useReactTable,
    VisibilityState,
} from "@tanstack/react-table"
import { ArrowUpDown, ChevronDown, MoreHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import DeleteButton from "./Delete-button";

export type SRDataType = {
    id: string
    service_id: string
    industry_id: string
    industry_name: string
    issue_type: string
    description: string
    contact_name: string
    contact_number: string
    contact_info: string
    createdAt: string
    updatedAt: string
    status: 'pending' | 'complete';
}

const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};
export const columns: ColumnDef<SRDataType>[] = [

    {
        id: "select",
        header: ({ table }) => (
            <Checkbox
                checked={
                    table.getIsAllPageRowsSelected() ||
                    (table.getIsSomePageRowsSelected() && "indeterminate")
                }
                onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                aria-label="Select all"
            />
        ),
        cell: ({ row }) => (
            <Checkbox
                checked={row.getIsSelected()}
                onCheckedChange={(value) => row.toggleSelected(!!value)}
                aria-label="Select row"
            />
        ),
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: "service_id",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Service ID
                    <ArrowUpDown />
                </Button>
            )
        },
        cell: ({ row }) => <div className="lowercase">{row.getValue("service_id")}</div>,
    },
    {
        accessorKey: "industry_id",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Industry ID
                    <ArrowUpDown />
                </Button>
            )
        },
        cell: ({ row }) => <div className="lowercase">{row.getValue("industry_id")}</div>,
    },
    {
        accessorKey: "industry_name",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Industry Name
                    <ArrowUpDown />
                </Button>
            )
        },
        cell: ({ row }) => <div className="lowercase">{row.getValue("industry_name")}</div>,
    },
    {
        accessorKey: "issue_type",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Issue Type
                    <ArrowUpDown />
                </Button>
            )
        },
        cell: ({ row }) => <div className="lowercase">{row.getValue("issue_type")}</div>,
    },

    {
        accessorKey: "contact_name",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Contact Name
                    <ArrowUpDown />
                </Button>
            )
        },
        cell: ({ row }) => <div className="lowercase">{row.getValue("contact_name")}</div>,
    },
    {
        accessorKey: "contact_number",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Contact Number
                    <ArrowUpDown />
                </Button>
            )
        },
        cell: ({ row }) => <div className="lowercase">{row.getValue("contact_number")}</div>,
    },
    {
        accessorKey: "contact_info",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Alternate Contact
                    <ArrowUpDown />
                </Button>
            )
        },
        cell: ({ row }) => <div className="lowercase">{row.getValue("contact_info")}</div>,
    },
    {
        accessorKey: "createdAt",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Created At
                    <ArrowUpDown />
                </Button>
            )
        },
        cell: ({ row }) => <div className="capitalize">{formatDateTime(row.getValue("createdAt"))}</div>,
    },
    {
        accessorKey: "description",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Description
                    <ArrowUpDown />
                </Button>
            )
        },
        cell: ({ row }) => <div className="lowercase">{row.getValue("description")}</div>,
    },

    {
        accessorKey: "status",
        header: () => {
            return (
                <Button
                    variant="ghost"
                >
                    Status
                </Button>
            )
        },
        cell: ({ row }) => <Badge variant="outline" className={`capitalize ${row.getValue("status") === "pending" ? "bg-yellow-100 text-yellow-500 border-yellow-100" : "bg-green-100 text-green-500 border-green-100"}`}>{row.getValue("status")}</Badge>,
    },
    {
        id: "actions",
        enableHiding: false,
        cell: ({ row }) => {
            const service_drop = row.original
            const { data: session } = useSession()
            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel className="font-semibold">Actions</DropdownMenuLabel>
                        <DropdownMenuItem
                            onClick={() => navigator.clipboard.writeText(service_drop.id)}
                        >
                            Copy support ticket ID
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem><Link href={`/support-ticket/${service_drop.id}`}>View support ticket</Link></DropdownMenuItem>
                        <DropdownMenuSeparator />
                        {session?.user.role === "Admin" ? <DropdownMenuItem ><DeleteButton ticketId={service_drop.id} /></DropdownMenuItem> : null}

                    </DropdownMenuContent>
                </DropdownMenu>
            )
        },
    },
]

export function SupportDataTable() {

    const [sorting, setSorting] = React.useState<SortingState>([])
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
        []
    )
    const [columnVisibility, setColumnVisibility] =
        React.useState<VisibilityState>({
            select: true,
            service_id: false,
            industry_id: true,
            industry_name: true,
            issue_type: true,
            contact_name: true,
            contact_number: true,
            contact_info: false,
            createdAt: true,
            description: false,
            status: true,
            actions: true, // Hide actions by default
        })
    const [rowSelection, setRowSelection] = React.useState({})
    const [data, setData] = React.useState<SRDataType[]>([]);

    const fetchData = async () => {
        try {
            const response = await fetch("/api/support-ticket");
            if (!response.ok) {
                // throw new Error('Network response was not ok');
                console.error("Failed to fetch data:", response.statusText);
                return;
            }
            const json = await response.json();
            if (!json || json.length === 0) {
                console.warn("No data found");
                return;
            }
            const dataArray = Object.values(json) as SRDataType[];
            setData(dataArray);
        } catch (error) {
            console.error('Error fetching data:', error);
            // Optionally set some error state to show to the user
        }
    };
    React.useEffect(() => {
        fetchData();
    }, []);
    const table = useReactTable({
        data,
        columns,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onColumnVisibilityChange: setColumnVisibility,
        onRowSelectionChange: setRowSelection,
        state: {
            sorting,
            columnFilters,
            columnVisibility,
            rowSelection,
        },
    })



    return (
        <div className="w-full">
            <div className="flex items-center py-4">
                <Input
                    placeholder="Filter industry name..."
                    value={(table.getColumn("industry_name")?.getFilterValue() as string) ?? ""}
                    onChange={(event) =>
                        table.getColumn("industry_name")?.setFilterValue(event.target.value)
                    }
                    className="max-w-sm"
                />
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="ml-auto">
                            Columns <ChevronDown />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        {table
                            .getAllColumns()
                            .filter((column) => column.getCanHide())
                            .map((column) => {
                                return (
                                    <DropdownMenuCheckboxItem
                                        key={column.id}
                                        className="capitalize"
                                        checked={column.getIsVisible()}
                                        onCheckedChange={(value) =>
                                            column.toggleVisibility(!!value)
                                        }
                                    >
                                        {column.id}
                                    </DropdownMenuCheckboxItem>
                                )
                            })}
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    return (
                                        <TableHead key={header.id}>
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                        </TableHead>
                                    )
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && "selected"}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <>
                                <TableRow>
                                    <TableCell><Checkbox aria-label="Select all" /></TableCell>
                                    <TableCell className="p-2 blur-xs">industry_456</TableCell>
                                    <TableCell className="p-2 blur-xs">Manufacturing</TableCell>
                                    <TableCell className="p-2 blur-xs">Construction</TableCell>
                                    <TableCell className="p-2 blur-xs">John Doe</TableCell>
                                    <TableCell className="p-2 blur-xs">123-456-7890</TableCell>
                                    <TableCell className="p-2 blur-xs">Jul 23, 2025, 05:41 PM</TableCell>
                                    <TableCell className="p-2  blur-xs"><Badge variant="outline" className={`capitalize bg-yellow-100 text-yellow-500 border-yellow-100}`}>Pending</Badge></TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><Checkbox aria-label="Select all" /></TableCell>
                                    <TableCell className="p-2 blur-xs">industry_456</TableCell>
                                    <TableCell className="p-2 blur-xs">Manufacturing</TableCell>
                                    <TableCell className="p-2 blur-xs">Construction</TableCell>
                                    <TableCell className="p-2 blur-xs">John Doe</TableCell>
                                    <TableCell className="p-2 blur-xs">123-456-7890</TableCell>
                                    <TableCell className="p-2 blur-xs">Jul 23, 2025, 05:41 PM</TableCell>
                                    <TableCell className="p-2 blur-xs"><Badge variant="outline" className={`capitalize bg-yellow-100 text-yellow-500 border-yellow-100}`}>Pending</Badge></TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><Checkbox aria-label="Select all" /></TableCell>
                                    <TableCell className="p-2 blur-xs">industry_456</TableCell>
                                    <TableCell className="p-2 blur-xs">Manufacturing</TableCell>
                                    <TableCell className="p-2 blur-xs">Construction</TableCell>
                                    <TableCell className="p-2 blur-xs">John Doe</TableCell>
                                    <TableCell className="p-2 blur-xs">123-456-7890</TableCell>
                                    <TableCell className="p-2 blur-xs">Jul 23, 2025, 05:41 PM</TableCell>
                                    <TableCell className="p-2 blur-xs"><Badge variant="outline" className={`capitalize bg-yellow-100 text-yellow-500 border-yellow-100}`}>Pending</Badge></TableCell>
                                </TableRow>
                            </>
                        )}
                    </TableBody>
                </Table>
            </div>
            <div className="flex items-center justify-end space-x-2 py-4">
                <div className="text-muted-foreground flex-1 text-sm">
                    {table.getFilteredSelectedRowModel().rows.length} of{" "}
                    {table.getFilteredRowModel().rows.length} row(s) selected.
                </div>
                <div className="space-x-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                    >
                        Previous
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                    >
                        Next
                    </Button>
                </div>
            </div>
        </div>
    )
}
