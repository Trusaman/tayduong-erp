import { Bell, Search, Moon, Sun, User, Menu, LogOut, Settings } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from '@tanstack/react-router'
import { cn } from '~/lib/utils'
import { Button } from '~/components/ui/button'
import { Input } from '~/components/ui/input'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '~/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '~/components/ui/avatar'
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from '~/components/ui/breadcrumb'
import { Separator } from '~/components/ui/separator'
import { Sheet, SheetContent, SheetTrigger } from '~/components/ui/sheet'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '~/components/ui/tooltip'

interface DashboardHeaderProps {
    sidebarCollapsed?: boolean
}

export function DashboardHeader({ sidebarCollapsed = false }: DashboardHeaderProps) {
    const [isDarkMode, setIsDarkMode] = useState(false)
    const location = useLocation()

    // Parse path for breadcrumbs
    const pathSegments = location.pathname.split('/').filter(Boolean)

    const toggleDarkMode = () => {
        setIsDarkMode(!isDarkMode)
        document.documentElement.classList.toggle('dark')
    }

    const notifications = [
        { id: 1, title: 'New order received', time: '5 min ago', unread: true },
        { id: 2, title: 'Inventory low: Steel Bars', time: '1 hour ago', unread: true },
        { id: 3, title: 'Report generated', time: '3 hours ago', unread: false },
    ]

    const unreadCount = notifications.filter((n) => n.unread).length

    return (
        <header
            className={cn(
                'sticky top-0 z-40 w-full transition-all duration-300',
                'bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60',
                'border-b border-border shadow-sm',
                sidebarCollapsed ? 'pl-[72px]' : 'pl-64', // Adjust padding based on sidebar logic if needed, or keep fixed positioning if that's how layout works
                // Note: The previous implementation used fixed + left offset. 
                // We'll stick to the previous positioning logic to ensure layout consistency, 
                // but use the new styling.
                'fixed right-0 h-16'
            )}
            style={{ left: sidebarCollapsed ? '72px' : '256px' }}
        >
            <div className="flex items-center justify-between h-full px-6">
                {/* Left: Breadcrumbs & Mobile Toggle */}
                <div className="flex items-center gap-4 flex-1">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="md:hidden">
                                <Menu className="h-5 w-5" />
                                <span className="sr-only">Toggle menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="w-[240px] sm:w-[300px]">
                            <div className="px-2 py-6">
                                <h2 className="text-lg font-bold tracking-tight">Tây Dương ERP</h2>
                                {/* Mobile menu content would go here */}
                            </div>
                        </SheetContent>
                    </Sheet>

                    <Breadcrumb className="hidden md:flex">
                        <BreadcrumbList>
                            <BreadcrumbItem>
                                <BreadcrumbLink asChild>
                                    <Link to="/">Dashboard</Link>
                                </BreadcrumbLink>
                            </BreadcrumbItem>
                            {pathSegments.map((segment, index) => {
                                const isLast = index === pathSegments.length - 1
                                const path = `/${pathSegments.slice(0, index + 1).join('/')}`

                                return (
                                    <div key={path} className="flex items-center">
                                        <BreadcrumbSeparator />
                                        <BreadcrumbItem>
                                            {isLast ? (
                                                <BreadcrumbPage className="capitalize">{segment}</BreadcrumbPage>
                                            ) : (
                                                <BreadcrumbLink asChild>
                                                    <Link to={path} className="capitalize">{segment}</Link>
                                                </BreadcrumbLink>
                                            )}
                                        </BreadcrumbItem>
                                    </div>
                                )
                            })}
                        </BreadcrumbList>
                    </Breadcrumb>
                </div>

                {/* Center: Search (Optional, or moved to right) */}
                {/* Keeping a flexible spacer or search here if needed */}

                {/* Right: Actions */}
                <div className="flex items-center gap-2 md:gap-4">
                    <div className="relative hidden md:block w-64 lg:w-80">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search..."
                            className="pl-9 h-9 bg-muted/50 focus:bg-background transition-colors border-none ring-offset-background focus-visible:ring-1 focus-visible:ring-ring"
                        />
                    </div>

                    <div className="flex items-center gap-1">
                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={toggleDarkMode}
                                        className="h-9 w-9 rounded-full"
                                    >
                                        <Sun className={cn(
                                            'h-4 w-4 transition-all rotate-0 scale-100',
                                            isDarkMode && '-rotate-90 scale-0 absolute'
                                        )} />
                                        <Moon className={cn(
                                            'h-4 w-4 transition-all rotate-90 scale-0 absolute',
                                            isDarkMode && 'rotate-0 scale-100'
                                        )} />
                                        <span className="sr-only">Toggle theme</span>
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>Toggle theme</p>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>

                        <DropdownMenu>
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full relative">
                                                <Bell className="h-4 w-4" />
                                                {unreadCount > 0 && (
                                                    <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-[hsl(43_68%_52%)] animate-[pulse-glow_2s_ease-in-out_infinite]" />
                                                )}
                                                <span className="sr-only">Notifications</span>
                                            </Button>
                                        </DropdownMenuTrigger>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>Notifications</p>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                            <DropdownMenuContent align="end" className="w-80">
                                <DropdownMenuLabel className="font-normal">
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium leading-none">Notifications</p>
                                        <p className="text-xs text-muted-foreground">
                                            You have {unreadCount} unread messages
                                        </p>
                                    </div>
                                </DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <div className="max-h-[300px] overflow-y-auto">
                                    {notifications.map((notification) => (
                                        <DropdownMenuItem key={notification.id} className="cursor-pointer">
                                            <div className="flex items-start gap-3 w-full">
                                                <div className={cn(
                                                    "w-2 h-2 mt-1.5 rounded-full",
                                                    notification.unread ? "bg-[hsl(43_68%_52%)]" : "bg-transparent"
                                                )} />
                                                <div className="flex-1 space-y-1">
                                                    <p className="text-sm font-medium leading-none">{notification.title}</p>
                                                    <p className="text-xs text-muted-foreground">{notification.time}</p>
                                                </div>
                                            </div>
                                        </DropdownMenuItem>
                                    ))}
                                </div>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="w-full text-center cursor-pointer justify-center text-[hsl(43_68%_52%)] focus:text-[hsl(43_68%_52%)]">
                                    View all notifications
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>

                    <Separator orientation="vertical" className="h-6 mx-1" />

                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="relative h-9 rounded-full gap-2 pl-2 pr-4 hover:bg-muted/50">
                                <Avatar className="h-8 w-8 border border-border">
                                    <AvatarImage src="/avatars/01.png" alt="@admin" />
                                    <AvatarFallback className="bg-[hsl(213_52%_24%)] text-white font-semibold">TD</AvatarFallback>
                                </Avatar>
                                <div className="flex flex-col items-start gap-0.5 text-left hidden sm:flex">
                                    <span className="text-sm font-medium leading-none">Admin</span>
                                    <span className="text-xs text-muted-foreground">Tây Dương Corp</span>
                                </div>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56">
                            <DropdownMenuLabel>My Account</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="cursor-pointer">
                                <User className="mr-2 h-4 w-4" />
                                <span>Profile</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="cursor-pointer">
                                <Settings className="mr-2 h-4 w-4" />
                                <span>Settings</span>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600 focus:text-red-600 cursor-pointer">
                                <LogOut className="mr-2 h-4 w-4" />
                                <span>Log out</span>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </header>
    )
}

export default DashboardHeader
