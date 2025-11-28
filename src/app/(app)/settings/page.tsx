"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, CreditCard, Palette, Moon, Sun } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "appearance", label: "Appearance", icon: Palette },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");

  const renderContent = () => {
    switch (activeTab) {
      case "profile":
        return <ProfileSettings />;
      case "billing":
        return <BillingSettings />;
      case "appearance":
        return <AppearanceSettings />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-[#0E0E12] to-[#1C1C22]">
      <aside className="w-64 flex-shrink-0 border-r border-white/10 p-6 flex flex-col gap-8">
        <div>
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-muted-foreground text-sm">Manage your account settings.</p>
        </div>
        <nav className="flex flex-col gap-2">
          {tabs.map((tab) => (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? "secondary" : "ghost"}
              className="justify-start gap-2"
              onClick={() => setActiveTab(tab.id)}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </Button>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-3xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}


function ProfileSettings() {
    return (
      <div>
        <h2 className="text-2xl font-bold mb-1">Profile</h2>
        <p className="text-muted-foreground mb-6">Update your personal information.</p>
        <Card className="bg-white/5 backdrop-blur-lg border-white/10">
          <CardContent className="pt-6">
            <div className="space-y-6">
              <div className="flex items-center gap-6">
                <Avatar className="w-20 h-20">
                  <AvatarImage src="https://picsum.photos/seed/user/100/100" />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <div className="space-y-2">
                   <Button variant="outline">Change Photo</Button>
                   <p className="text-xs text-muted-foreground">JPG, GIF or PNG. 1MB max.</p>
                </div>
              </div>
              <Separator className="bg-white/10" />
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" defaultValue="Synapse User" className="bg-transparent" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue="user@synapse.ai" className="bg-transparent"/>
              </div>
            </div>
          </CardContent>
        </Card>
         <div className="flex justify-end mt-6">
            <Button className="button-glow">Save Changes</Button>
        </div>
      </div>
    );
  }
  
  function BillingSettings() {
    return (
      <div>
        <h2 className="text-2xl font-bold mb-1">Billing</h2>
        <p className="text-muted-foreground mb-6">Manage your subscription and payment method.</p>
        <div className="space-y-6">
            <Card className="bg-white/5 backdrop-blur-lg border-white/10">
                <CardHeader>
                    <CardTitle>Current Plan</CardTitle>
                    <CardDescription>You are currently on the Free plan.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button className="button-glow-accent">Upgrade to Pro</Button>
                </CardContent>
            </Card>
            <Card className="bg-white/5 backdrop-blur-lg border-white/10">
                <CardHeader>
                    <CardTitle>Payment Method</CardTitle>
                    <CardDescription>No payment method on file.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button variant="outline">Add Payment Method</Button>
                </CardContent>
            </Card>
        </div>
      </div>
    );
  }
  
  function AppearanceSettings() {
    const [isDarkTheme, setIsDarkTheme] = useState(true);
    return (
       <div>
        <h2 className="text-2xl font-bold mb-1">Appearance</h2>
        <p className="text-muted-foreground mb-6">Customize the look and feel of the app.</p>
        <Card className="bg-white/5 backdrop-blur-lg border-white/10">
          <CardContent className="pt-6">
             <div className="flex items-center justify-between">
                <div>
                    <Label htmlFor="theme" className="font-medium">Theme</Label>
                    <p className="text-sm text-muted-foreground">Select your preferred theme.</p>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-white/10 p-1">
                   <Button variant={isDarkTheme ? "secondary" : "ghost"} size="icon" onClick={() => setIsDarkTheme(true)} className="rounded-full h-8 w-8">
                        <Moon className="h-4 w-4" />
                   </Button>
                   <Button variant={!isDarkTheme ? "secondary" : "ghost"} size="icon" onClick={() => setIsDarkTheme(false)} className="rounded-full h-8 w-8">
                        <Sun className="h-4 w-4" />
                   </Button>
                </div>
             </div>
             <Separator className="my-6 bg-white/10" />
              <div className="flex items-center justify-between">
                  <div>
                      <Label htmlFor="compact-mode">Compact Mode</Label>
                      <p className="text-sm text-muted-foreground">Reduces padding and margins for a denser layout.</p>
                  </div>
                  <Switch id="compact-mode" />
              </div>
          </CardContent>
        </Card>
      </div>
    );
  }
  