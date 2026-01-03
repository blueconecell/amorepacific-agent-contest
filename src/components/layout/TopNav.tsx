"use client";

import { Bell, Search, Globe } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

export function TopNav() {
    return (
        <header className="h-16 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-6 flex items-center justify-between sticky top-0 z-10">
            <div className="flex items-center gap-4 w-1/3">
                {/* Market Selector */}
                <Select defaultValue="amazon-us">
                    <SelectTrigger className="w-[180px] bg-background/50 border-input/50 focus:ring-sidebar-ring">
                        <div className="flex items-center gap-2">
                            <Globe className="w-4 h-4 text-muted-foreground" />
                            <SelectValue placeholder="Select Market" />
                        </div>
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="amazon-us">Amazon US</SelectItem>
                        <SelectItem value="amazon-jp">Amazon JP</SelectItem>
                        <SelectItem value="shopee-sg">Shopee SG</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="flex items-center gap-2 w-1/3 justify-center">
                <span className="text-sm font-medium text-muted-foreground/60 hidden md:block">
                    Dashboard / Overview
                </span>
            </div>

            <div className="flex items-center justify-end gap-3 w-1/3">
                {/* Search - Visual only for now */}
                <div className="relative hidden md:block w-64">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search analysis..."
                        className="pl-9 bg-background/50 border-input/50 focus-visible:ring-sidebar-ring"
                    />
                </div>

                {/* Notifications */}
                <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-background" />
                </Button>

                {/* Profile */}
                <Avatar className="h-8 w-8 cursor-pointer ring-2 ring-transparent hover:ring-sidebar-ring transition-all">
                    <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                    <AvatarFallback>AD</AvatarFallback>
                </Avatar>
            </div>
        </header>
    );
}
