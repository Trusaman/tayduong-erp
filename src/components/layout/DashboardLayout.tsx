import { useState, createContext, useContext, type ReactNode } from 'react'
import { cn } from '~/lib/utils'
import { Sidebar } from './Sidebar'
import { DashboardHeader } from './DashboardHeader'

interface DashboardLayoutContextType {
    sidebarCollapsed: boolean
    setSidebarCollapsed: (collapsed: boolean) => void
}

const DashboardLayoutContext = createContext<DashboardLayoutContextType>({
    sidebarCollapsed: false,
    setSidebarCollapsed: () => { },
})

export const useDashboardLayout = () => useContext(DashboardLayoutContext)

interface DashboardLayoutProps {
    children: ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

    return (
        <DashboardLayoutContext.Provider value={{ sidebarCollapsed, setSidebarCollapsed }}>
            <div className="min-h-screen bg-background">
                <Sidebar />
                <DashboardHeader sidebarCollapsed={sidebarCollapsed} />

                {/* Main Content */}
                <main
                    className={cn(
                        'relative z-0 pt-16 min-h-screen transition-all duration-300',
                        sidebarCollapsed ? 'pl-[72px]' : 'pl-64'
                    )}
                >
                    <div className="p-6">
                        {children}
                    </div>
                </main>
            </div>
        </DashboardLayoutContext.Provider>
    )
}

export default DashboardLayout
