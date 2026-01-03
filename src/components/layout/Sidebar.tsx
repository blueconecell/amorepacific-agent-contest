"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    Home,
    BarChart2,
    BrainCircuit,
    FileText,
    Settings,
    LineChart,
} from "lucide-react";

const navigation = [
    { name: "Home", href: "/", icon: Home },
    { name: "Ranking Analysis", href: "/ranking", icon: LineChart },
    { name: "AI Strategy Feed", href: "/strategy", icon: BrainCircuit },
    { name: "Reports & Export", href: "/reports", icon: FileText },
    { name: "Agent Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="flex flex-col h-full w-64 bg-sidebar border-r border-sidebar-border shadow-xl">
            <div className="flex h-16 items-center px-6 border-b border-sidebar-border/50">
                <div className="flex items-center gap-2 font-bold text-xl text-primary tracking-tight">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
                        A
                    </div>
                    <span>Amore Agent</span>
                </div>
            </div>
            <div className="flex-1 overflow-y-auto py-4">
                <nav className="flex flex-col gap-1 px-3">
                    {navigation.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-200",
                                    isActive
                                        ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                                        : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                                )}
                            >
                                <item.icon className={cn("w-4 h-4", isActive ? "text-primary" : "text-muted-foreground")} />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>
            </div>
            <div className="p-4 border-t border-sidebar-border/50">
                <div className="rounded-lg bg-sidebar-accent/50 p-4">
                    <div className="flex items-center gap-3">
                        <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                        <p className="text-xs font-medium text-muted-foreground">System Online</p>
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-1">Collecting data from Amazon US</p>
                </div>
            </div>
        </div>
    );
}
