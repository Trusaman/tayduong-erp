import { Bell, Search, Moon, Sun, User, ChevronDown, X } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'
import { cn } from '~/lib/utils'
import { Button } from '~/components/ui/button'
import { Input } from '~/components/ui/input'

interface DashboardHeaderProps {
    sidebarCollapsed?: boolean
}

export function DashboardHeader({ sidebarCollapsed = false }: DashboardHeaderProps) {
    const [isDarkMode, setIsDarkMode] = useState(false)
    const [showNotifications, setShowNotifications] = useState(false)
    const [showUserMenu, setShowUserMenu] = useState(false)

    const notificationRef = useRef<HTMLDivElement>(null)
    const userMenuRef = useRef<HTMLDivElement>(null)

    // Close dropdowns when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
                setShowNotifications(false)
            }
            if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
                setShowUserMenu(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const toggleDarkMode = () => {
        setIsDarkMode(!isDarkMode)
        document.documentElement.classList.toggle('dark')
    }

    const notifications = [
        { id: 1, title: 'New order received', time: '5 min ago', unread: true },
        { id: 2, title: 'Inventory low: Steel Bars', time: '1 hour ago', unread: true },
        { id: 3, title: 'Report generated', time: '3 hours ago', unread: false },
    ]

    const unreadCount = notifications.filter(n => n.unread).length

    return (
        <header
            className={cn(
                'fixed top-0 right-0 z-30 h-16 transition-all duration-300',
                'bg-background border-b border-border shadow-sm',
                sidebarCollapsed ? 'left-[72px]' : 'left-64'
            )}
        >
            <div className="flex items-center justify-between h-full px-6">
                {/* Left: Search */}
                <div className="flex-1 max-w-md">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search anything..."
                            className="pl-10 h-10 bg-muted border-border focus:border-[hsl(43_68%_52%)] focus:bg-background text-foreground placeholder:text-muted-foreground"
                        />
                    </div>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-1">
                    {/* Dark Mode Toggle */}
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleDarkMode}
                        className="h-10 w-10 rounded-lg hover:bg-muted"
                    >
                        <Sun className={cn(
                            'h-5 w-5 transition-all text-foreground',
                            isDarkMode ? 'rotate-90 scale-0 absolute' : 'rotate-0 scale-100'
                        )} />
                        <Moon className={cn(
                            'h-5 w-5 transition-all text-foreground',
                            isDarkMode ? 'rotate-0 scale-100' : '-rotate-90 scale-0 absolute'
                        )} />
                    </Button>

                    {/* Notifications */}
                    <div className="relative" ref={notificationRef}>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                                setShowNotifications(!showNotifications)
                                setShowUserMenu(false)
                            }}
                            className="h-10 w-10 rounded-lg hover:bg-muted relative"
                        >
                            <Bell className="h-5 w-5 text-foreground" />
                            {unreadCount > 0 && (
                                <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                                    {unreadCount}
                                </span>
                            )}
                        </Button>

                        {/* Notifications Dropdown */}
                        {showNotifications && (
                            <div className="absolute right-0 top-full mt-2 w-80 bg-card border border-border rounded-xl shadow-xl z-50 overflow-hidden">
                                <div className="px-4 py-3 border-b border-border bg-muted flex items-center justify-between">
                                    <h3 className="font-semibold text-sm text-foreground">Notifications</h3>
                                    <button
                                        onClick={() => setShowNotifications(false)}
                                        className="p-1 rounded hover:bg-background"
                                    >
                                        <X className="w-4 h-4 text-muted-foreground" />
                                    </button>
                                </div>
                                <div className="max-h-64 overflow-y-auto">
                                    {notifications.map((notif) => (
                                        <div
                                            key={notif.id}
                                            className={cn(
                                                'px-4 py-3 border-b border-border last:border-0 cursor-pointer',
                                                'hover:bg-muted transition-colors',
                                                notif.unread && 'bg-blue-50 dark:bg-blue-500/10'
                                            )}
                                        >
                                            <div className="flex items-start gap-3">
                                                {notif.unread && (
                                                    <span className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                                                )}
                                                <div className={cn(!notif.unread && 'ml-5')}>
                                                    <p className="text-sm font-medium text-foreground">{notif.title}</p>
                                                    <p className="text-xs text-muted-foreground mt-0.5">{notif.time}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="px-4 py-2.5 border-t border-border bg-muted">
                                    <button className="text-xs text-[hsl(213_52%_24%)] dark:text-[hsl(43_68%_52%)] hover:underline w-full text-center font-medium">
                                        View all notifications
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Divider */}
                    <div className="w-px h-8 bg-border mx-2" />

                    {/* User Menu */}
                    <div className="relative" ref={userMenuRef}>
                        <button
                            onClick={() => {
                                setShowUserMenu(!showUserMenu)
                                setShowNotifications(false)
                            }}
                            className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-muted transition-colors"
                        >
                            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[hsl(213_52%_24%)] to-[hsl(43_68%_52%)] flex items-center justify-center text-white font-bold text-sm shadow-md">
                                TD
                            </div>
                            <div className="hidden md:block text-left">
                                <p className="text-sm font-semibold text-foreground leading-tight">Admin</p>
                                <p className="text-[11px] text-muted-foreground leading-tight">Tây Dương Corp</p>
                            </div>
                            <ChevronDown className={cn(
                                "w-4 h-4 text-muted-foreground hidden md:block transition-transform",
                                showUserMenu && "rotate-180"
                            )} />
                        </button>

                        {/* User Dropdown */}
                        {showUserMenu && (
                            <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-xl shadow-xl z-50 overflow-hidden">
                                <div className="py-1">
                                    <button className="w-full px-4 py-2.5 text-left text-sm hover:bg-muted transition-colors flex items-center gap-3 text-foreground">
                                        <User className="w-4 h-4" />
                                        Profile
                                    </button>
                                    <button className="w-full px-4 py-2.5 text-left text-sm hover:bg-muted transition-colors flex items-center gap-3 text-foreground">
                                        <Bell className="w-4 h-4" />
                                        Preferences
                                    </button>
                                    <hr className="my-1 border-border" />
                                    <button className="w-full px-4 py-2.5 text-left text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors font-medium">
                                        Sign out
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    )
}

export default DashboardHeader
