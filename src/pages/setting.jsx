import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function SettingsPage() {
    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>Application Settings</CardTitle>
                <CardDescription>Customize your experience.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <Label htmlFor="email-notifications" className="font-semibold">Email Notifications</Label>
                        <p className="text-sm text-gray-500">Receive summaries and alerts via email.</p>
                    </div>
                    <Switch id="email-notifications" />
                </div>
                <div className="flex items-center justify-between">
                    <div>
                        <Label htmlFor="dark-mode" className="font-semibold">Dark Mode</Label>
                        <p className="text-sm text-gray-500">Enable a darker color scheme.</p>
                    </div>
                    <Switch id="dark-mode" />
                </div>
                 <div className="flex items-center justify-between">
                    <div>
                        <Label htmlFor="auto-invoice" className="font-semibold">Automatic Invoicing</Label>
                        <p className="text-sm text-gray-500">Generate monthly invoices for regular customers automatically.</p>
                    </div>
                    <Switch id="auto-invoice" checked />
                </div>
            </CardContent>
        </Card>
    );
}