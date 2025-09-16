import React, { useState, useEffect } from "react";
import { Invoice } from "@/entities/all";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PlusCircle } from "lucide-react";
import { format } from "date-fns";

export default function BillingPage() {
    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchInvoices = async () => {
            setLoading(true);
            const data = await Invoice.list('-issue_date');
            setInvoices(data);
            setLoading(false);
        };
        fetchInvoices();
    }, []);

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Billing & Invoices</h1>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" /> Create Invoice
                </Button>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>All Invoices</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Invoice #</TableHead>
                                <TableHead>Customer</TableHead>
                                <TableHead>Issue Date</TableHead>
                                <TableHead>Due Date</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {loading ? (
                                <TableRow><TableCell colSpan="6">Loading...</TableCell></TableRow>
                            ) : (
                                invoices.map(invoice => (
                                    <TableRow key={invoice.id}>
                                        <TableCell className="font-medium">{invoice.invoice_number}</TableCell>
                                        <TableCell>{invoice.customer_name}</TableCell>
                                        <TableCell>{format(new Date(invoice.issue_date), 'MMM d, yyyy')}</TableCell>
                                        <TableCell>{format(new Date(invoice.due_date), 'MMM d, yyyy')}</TableCell>
                                        <TableCell>${invoice.total_amount.toFixed(2)}</TableCell>
                                        <TableCell>
                                            <Badge variant={invoice.status === 'Paid' ? 'default' : 'secondary'}
                                                className={`${
                                                    invoice.status === 'Paid' ? 'bg-green-100 text-green-700' :
                                                    invoice.status === 'Sent' ? 'bg-blue-100 text-blue-700' :
                                                    invoice.status === 'Overdue' ? 'bg-red-100 text-red-700' :
                                                    'bg-gray-100 text-gray-700'
                                                }`}
                                            >{invoice.status}</Badge>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}