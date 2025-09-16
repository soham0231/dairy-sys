import React, { useState, useEffect } from "react";
import { User } from "@/entities/User";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function ProfilePage() {
    const [user, setUser] = useState(null);
    const [farmName, setFarmName] = useState('');
    const [fullName, setFullName] = useState('');

    useEffect(() => {
        const fetchUser = async () => {
            const currentUser = await User.me();
            setUser(currentUser);
            setFarmName(currentUser.farm_name || '');
            setFullName(currentUser.full_name || '');
        };
        fetchUser();
    }, []);

    const handleSave = async () => {
        await User.updateMyUserData({ farm_name: farmName, full_name: fullName });
        alert("Profile updated!");
    };

    if (!user) return <div>Loading profile...</div>;

    const getInitials = (name) => {
        if (!name) return 'U';
        return name.split(' ').map(n => n[0]).join('').toUpperCase();
    }

    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>User Profile</CardTitle>
                <CardDescription>Manage your personal and farm information.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-center gap-6">
                    <Avatar className="w-20 h-20">
                        <AvatarImage src={user.profile_picture} />
                        <AvatarFallback className="text-3xl bg-green-100 text-green-700">{getInitials(user.full_name)}</AvatarFallback>
                    </Avatar>
                    <Button variant="outline">Change Picture</Button>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" value={fullName} onChange={e => setFullName(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="farmName">Farm Name</Label>
                    <Input id="farmName" value={farmName} onChange={e => setFarmName(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" value={user.email} disabled />
                </div>
                <div className="flex justify-end">
                    <Button onClick={handleSave}>Save Changes</Button>
                </div>
            </CardContent>
        </Card>
    );
}