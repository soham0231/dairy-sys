import React, { useState, useEffect } from "react";
import { Cow } from "@/entities/all";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle } from "lucide-react";
import { format } from "date-fns";

export default function HerdPage() {
    const [cows, setCows] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCows = async () => {
            setLoading(true);
            const data = await Cow.list();
            setCows(data);
            setLoading(false);
        };
        fetchCows();
    }, []);

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Herd Management</h1>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Cow
                </Button>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Your Herd</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Tag ID</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Breed</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Birth Date</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {loading ? (
                                <TableRow><TableCell colSpan="5">Loading...</TableCell></TableRow>
                            ) : (
                                cows.map(cow => (
                                    <TableRow key={cow.id}>
                                        <TableCell className="font-medium">{cow.tag_id}</TableCell>
                                        <TableCell>{cow.name}</TableCell>
                                        <TableCell>{cow.breed}</TableCell>
                                        <TableCell>{cow.status}</TableCell>
                                        <TableCell>{format(new Date(cow.birth_date), 'MMM d, yyyy')}</TableCell>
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