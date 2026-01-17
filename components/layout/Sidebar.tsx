'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Target, Users, BarChart3, Settings, LogOut } from 'lucide-react';
import { signOut, useSession } from 'next-auth/react';

const navItems = [
    { href: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/deals', icon: Target, label: 'Deals' },
    { href: '/contacts', icon: Users, label: 'Contacts' },
    { href: '/analytics', icon: BarChart3, label: 'Analytics' },
    { href: '/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const { data: session } = useSession();

    const handleLogout = async () => {
        // Clear the auth cookie
        document.cookie = 'auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT';
        await signOut({ redirect: false });
        router.push('/login');
    };

    // Get user initials
    const userInitials = session?.user?.name
        ? session.user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
        : 'U';

    return (
        <aside className="sidebar">
            {/* Weekli Logo */}
            <div className="sidebar-logo" title="Weekli CRM">
                <span style={{
                    fontSize: 18,
                    fontWeight: 800,
                    color: '#000',
                    letterSpacing: '-0.5px',
                }}>W</span>
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`sidebar-link ${isActive ? 'active' : ''}`}
                            title={item.label}
                        >
                            <item.icon style={{ width: 20, height: 20 }} />
                        </Link>
                    );
                })}
            </nav>

            {/* User avatar and logout */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                <button
                    onClick={handleLogout}
                    className="sidebar-link"
                    title="Logout"
                    style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                >
                    <LogOut style={{ width: 20, height: 20 }} />
                </button>
                <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: 'linear-gradient(135deg, #D4A853, #A67B22)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#000', fontWeight: 700, fontSize: 14
                }}>{userInitials}</div>
            </div>
        </aside>
    );
}
