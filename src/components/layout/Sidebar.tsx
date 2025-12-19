import { Link, useLocation } from '@tanstack/react-router'
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    BarChart3,
    Settings,
    Users,
    FileText,
    ChevronLeft,
    ChevronRight,
    LogOut,
} from 'lucide-react'
import { useState } from 'react'
import { cn } from '~/lib/utils'

interface NavItem {
    title: string
    href: string
    icon: React.ComponentType<{ className?: string }>
    badge?: number
}

const mainNavItems: NavItem[] = [
    { title: 'Dashboard', href: '/', icon: LayoutDashboard },
    { title: 'Inventory', href: '/inventory', icon: Package, badge: 3 },
    { title: 'Orders', href: '/orders', icon: ShoppingCart },
    { title: 'Reports', href: '/reports', icon: BarChart3 },
    { title: 'Customers', href: '/customers', icon: Users },
    { title: 'Documents', href: '/documents', icon: FileText },
]

const bottomNavItems: NavItem[] = [
    { title: 'Settings', href: '/settings', icon: Settings },
]

export function Sidebar() {
    const [collapsed, setCollapsed] = useState(false)
    const location = useLocation()

    return (
        <aside
            className={cn(
                'fixed left-0 top-0 z-40 h-screen transition-all duration-300 ease-in-out',
                'bg-[hsl(213_55%_15%)] border-r border-[hsl(213_40%_22%)]',
                collapsed ? 'w-[72px]' : 'w-64',
            )}
        >
            <div className="flex h-full flex-col">
                {/* Logo Section */}
                <div className={cn(
                    'flex items-center border-b border-[hsl(213_40%_22%)] h-16 px-4',
                    collapsed ? 'justify-center' : 'justify-between'
                )}>
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="relative">
                            <img
                                src="/Logo Tây Dương tách nền.png"
                                alt="Tây Dương"
                                className={cn(
                                    'transition-all duration-300',
                                    collapsed ? 'w-10 h-10' : 'w-10 h-10'
                                )}
                            />
                        </div>
                        {!collapsed && (
                            <div className="flex flex-col animate-fade-in">
                                <span className="font-bold text-white text-lg leading-tight">
                                    Tây Dương
                                </span>
                                <span className="text-[10px] text-gray-400 uppercase tracking-wider">
                                    ERP System
                                </span>
                            </div>
                        )}
                    </Link>
                </div>

                {/* Main Navigation */}
                <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
                    {!collapsed && (
                        <span className="px-3 text-[10px] font-semibold uppercase tracking-wider text-gray-500 mb-2 block">
                            Main Menu
                        </span>
                    )}
                    {mainNavItems.map((item) => {
                        const isActive = location.pathname === item.href
                        return (
                            <Link
                                key={item.href}
                                to={item.href}
                                className={cn(
                                    'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
                                    'group relative overflow-hidden',
                                    isActive
                                        ? 'bg-[hsl(43_68%_52%)] text-[hsl(213_55%_10%)] font-semibold shadow-gold'
                                        : 'text-gray-300 hover:bg-[hsl(213_40%_22%)] hover:text-white',
                                    collapsed && 'justify-center px-0'
                                )}
                            >
                                {isActive && (
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
                                )}
                                <item.icon className={cn(
                                    'shrink-0 transition-transform duration-200',
                                    collapsed ? 'w-5 h-5' : 'w-5 h-5',
                                    !isActive && 'group-hover:scale-110'
                                )} />
                                {!collapsed && (
                                    <>
                                        <span className="text-sm">{item.title}</span>
                                        {item.badge && (
                                            <span className={cn(
                                                'ml-auto px-2 py-0.5 text-[10px] font-bold rounded-full',
                                                isActive
                                                    ? 'bg-[hsl(213_55%_15%)] text-white'
                                                    : 'bg-[hsl(43_68%_52%)] text-[hsl(213_55%_10%)]'
                                            )}>
                                                {item.badge}
                                            </span>
                                        )}
                                    </>
                                )}
                            </Link>
                        )
                    })}
                </nav>

                {/* Bottom Section */}
                <div className="border-t border-[hsl(213_40%_22%)] py-4 px-3 space-y-1">
                    {bottomNavItems.map((item) => {
                        const isActive = location.pathname === item.href
                        return (
                            <Link
                                key={item.href}
                                to={item.href}
                                className={cn(
                                    'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
                                    'group',
                                    isActive
                                        ? 'bg-[hsl(213_40%_22%)] text-white'
                                        : 'text-gray-300 hover:bg-[hsl(213_40%_22%)] hover:text-white',
                                    collapsed && 'justify-center px-0'
                                )}
                            >
                                <item.icon className={cn(
                                    'shrink-0 w-5 h-5 transition-transform duration-200',
                                    !isActive && 'group-hover:scale-110'
                                )} />
                                {!collapsed && <span className="text-sm">{item.title}</span>}
                            </Link>
                        )
                    })}

                    {/* Logout Button */}
                    <button
                        className={cn(
                            'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 w-full',
                            'text-gray-300 hover:bg-red-500/20 hover:text-red-400',
                            collapsed && 'justify-center px-0'
                        )}
                    >
                        <LogOut className="shrink-0 w-5 h-5" />
                        {!collapsed && <span className="text-sm">Logout</span>}
                    </button>
                </div>

                {/* Collapse Toggle */}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className={cn(
                        'absolute -right-3 top-20 w-6 h-6 rounded-full',
                        'bg-[hsl(213_55%_15%)] border border-[hsl(213_40%_22%)]',
                        'flex items-center justify-center',
                        'text-gray-400 hover:text-[hsl(43_68%_52%)] hover:border-[hsl(43_68%_52%)]',
                        'transition-all duration-200 hover:scale-110',
                        'shadow-lg'
                    )}
                >
                    {collapsed ? (
                        <ChevronRight className="w-3 h-3" />
                    ) : (
                        <ChevronLeft className="w-3 h-3" />
                    )}
                </button>
            </div>
        </aside>
    )
}

export default Sidebar
