'use client';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
    LayoutDashboard,
    Users,
    Target,
    BarChart3,
    Settings,
    Menu,
    X,
    Zap,
    Bell,
    Search,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const links = [
    { href: '/', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/deals', label: 'Deals', icon: Target },
    { href: '/contacts', label: 'Contacts', icon: Users },
    { href: '/analytics', label: 'Analytics', icon: BarChart3 },
    { href: '/settings', label: 'Settings', icon: Settings },
];

interface SidebarProps {
    className?: string;
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
}

function Sidebar({ className, isOpen, setIsOpen }: SidebarProps) {
    const pathname = usePathname();

    return (
        <aside
            className={cn(
                "fixed inset-y-0 left-0 z-50 w-20 flex flex-col transition-all duration-300 ease-in-out lg:static lg:inset-auto",
                "bg-[#0D0D0D] border-r border-white/5",
                isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
                className
            )}
        >
            {/* Logo */}
            <div className="flex h-20 items-center justify-center">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-gold-glow">
                    <Zap className="h-5 w-5 text-black" />
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 flex flex-col items-center py-8 space-y-4">
                {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = pathname === link.href;
                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                "flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-200 group relative",
                                isActive
                                    ? "bg-gold/10 text-gold shadow-gold-glow"
                                    : "text-muted-foreground hover:bg-white/5 hover:text-white"
                            )}
                            title={link.label}
                        >
                            <Icon className="h-5 w-5" />
                            {isActive && (
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-gold rounded-r-full" />
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* User Avatar */}
            <div className="pb-6 flex justify-center">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-gold-300 to-gold-500 flex items-center justify-center text-black font-bold text-sm">
                    RV
                </div>
            </div>
        </aside>
    );
}

export function Shell({ children }: { children: React.ReactNode }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex h-screen bg-background overflow-hidden">
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Top Header */}
                <header className="h-16 border-b border-white/5 flex items-center justify-between px-6">
                    <div className="flex items-center gap-4">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="lg:hidden text-muted-foreground hover:text-white"
                            onClick={() => setSidebarOpen(true)}
                        >
                            <Menu className="h-5 w-5" />
                        </Button>

                        <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/5">
                            <Search className="h-4 w-4 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="bg-transparent border-none outline-none text-sm text-white placeholder:text-muted-foreground w-48"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-gold relative">
                            <Bell className="h-5 w-5" />
                            <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-gold rounded-full" />
                        </Button>
                    </div>
                </header>

                {/* Main Content */}
                <main className="flex-1 overflow-auto p-6">
                    <div className="max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
