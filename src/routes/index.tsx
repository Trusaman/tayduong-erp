import { Link, createFileRoute } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { convexQuery } from '@convex-dev/react-query'
import { api } from '../../convex/_generated/api'
import { DashboardLayout } from '~/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card'
import { Button } from '~/components/ui/button'
import {
  Package,
  TrendingUp,
  ShoppingCart,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  BarChart3,
  Clock,
  CheckCircle2,
  AlertTriangle,
  FileText,
} from 'lucide-react'
import { cn } from '~/lib/utils'

export const Route = createFileRoute('/')({
  component: Dashboard,
})

// KPI Card Component
interface KPICardProps {
  title: string
  value: string
  subtitle: string
  change: number
  icon: React.ComponentType<{ className?: string }>
  iconBg: string
  delay?: number
}

function KPICard({ title, value, subtitle, change, icon: Icon, iconBg, delay = 0 }: KPICardProps) {
  const isPositive = change >= 0

  return (
    <Card
      className="relative overflow-hidden group hover:shadow-premium transition-all duration-300 animate-fade-in border-border/50"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Subtle gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--accent))]/0 to-[hsl(var(--accent))]/5 opacity-0 group-hover:opacity-100 transition-opacity" />

      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
            <p className="text-3xl font-bold text-foreground mb-1">{value}</p>
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          </div>
          <div className={cn(
            'w-12 h-12 rounded-xl flex items-center justify-center shrink-0',
            'group-hover:scale-110 transition-transform duration-300',
            iconBg
          )}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>

        {/* Change indicator */}
        <div className="mt-4 flex items-center gap-1">
          {isPositive ? (
            <ArrowUpRight className="w-4 h-4 text-emerald-500" />
          ) : (
            <ArrowDownRight className="w-4 h-4 text-red-500" />
          )}
          <span className={cn(
            'text-sm font-medium',
            isPositive ? 'text-emerald-500' : 'text-red-500'
          )}>
            {isPositive ? '+' : ''}{change}%
          </span>
          <span className="text-xs text-muted-foreground ml-1">vs last month</span>
        </div>
      </CardContent>
    </Card>
  )
}

// Quick Action Button
interface QuickActionProps {
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  href: string
  variant?: 'primary' | 'secondary'
}

function QuickAction({ title, description, icon: Icon, href, variant = 'secondary' }: QuickActionProps) {
  return (
    <Link
      to={href}
      className={cn(
        'flex items-center gap-4 p-4 rounded-xl transition-all duration-300 group',
        variant === 'primary'
          ? 'bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(213_52%_30%)] text-primary-foreground hover:shadow-navy'
          : 'bg-card border border-border hover:border-[hsl(var(--accent))]/50 hover:shadow-gold'
      )}
    >
      <div className={cn(
        'w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-110',
        variant === 'primary'
          ? 'bg-white/20'
          : 'bg-[hsl(var(--accent))]/10'
      )}>
        <Icon className={cn(
          'w-5 h-5',
          variant === 'primary' ? 'text-white' : 'text-[hsl(var(--accent))]'
        )} />
      </div>
      <div>
        <p className={cn(
          'font-semibold text-sm',
          variant === 'primary' ? 'text-white' : 'text-foreground'
        )}>{title}</p>
        <p className={cn(
          'text-xs',
          variant === 'primary' ? 'text-white/70' : 'text-muted-foreground'
        )}>{description}</p>
      </div>
      <ArrowUpRight className={cn(
        'w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity',
        variant === 'primary' ? 'text-white' : 'text-[hsl(var(--accent))]'
      )} />
    </Link>
  )
}

// Activity Item
interface ActivityItemProps {
  title: string
  description: string
  time: string
  status: 'success' | 'warning' | 'pending'
  delay?: number
}

function ActivityItem({ title, description, time, status, delay = 0 }: ActivityItemProps) {
  const statusConfig = {
    success: { icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    warning: { icon: AlertTriangle, color: 'text-amber-500', bg: 'bg-amber-500/10' },
    pending: { icon: Clock, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  }

  const { icon: StatusIcon, color, bg } = statusConfig[status]

  return (
    <div
      className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors animate-slide-in-left"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center shrink-0', bg)}>
        <StatusIcon className={cn('w-4 h-4', color)} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">{title}</p>
        <p className="text-xs text-muted-foreground truncate">{description}</p>
      </div>
      <span className="text-xs text-muted-foreground shrink-0">{time}</span>
    </div>
  )
}

function Dashboard() {
  // Using real data from Convex when available
  const {
    data: { numbers },
  } = useSuspenseQuery(convexQuery(api.myFunctions.listNumbers, { count: 10 }))

  const kpiData = [
    {
      title: 'Total Inventory',
      value: '2,847',
      subtitle: 'Items in stock',
      change: 12.5,
      icon: Package,
      iconBg: 'bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(213_52%_30%)]',
    },
    {
      title: 'Monthly Revenue',
      value: '₫847.2M',
      subtitle: 'This month',
      change: 8.2,
      icon: DollarSign,
      iconBg: 'bg-gradient-to-br from-[hsl(var(--accent))] to-[hsl(40_75%_45%)]',
    },
    {
      title: 'Active Orders',
      value: '156',
      subtitle: 'Pending delivery',
      change: -3.1,
      icon: ShoppingCart,
      iconBg: 'bg-gradient-to-br from-emerald-500 to-emerald-600',
    },
    {
      title: 'Growth Rate',
      value: '23.5%',
      subtitle: 'Year over year',
      change: 15.3,
      icon: TrendingUp,
      iconBg: 'bg-gradient-to-br from-violet-500 to-violet-600',
    },
  ]

  const recentActivities = [
    { title: 'New order #ORD-2847', description: 'Steel bars - 500 units', time: '5 min ago', status: 'success' as const },
    { title: 'Inventory alert', description: 'Copper wire stock is low', time: '1 hour ago', status: 'warning' as const },
    { title: 'Order dispatched #ORD-2846', description: 'Shipped to Hanoi warehouse', time: '2 hours ago', status: 'success' as const },
    { title: 'Report generated', description: 'Monthly sales Q4 2024', time: '3 hours ago', status: 'pending' as const },
    { title: 'New customer registered', description: 'ABC Construction Co.', time: '5 hours ago', status: 'success' as const },
  ]

  return (
    <DashboardLayout>
      {/* Page Header */}
      <div className="mb-8 animate-fade-in">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Welcome back, <span className="text-gradient-brand">Admin</span>
            </h1>
            <p className="text-muted-foreground mt-1">
              Here's what's happening with your business today.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2">
              <FileText className="w-4 h-4" />
              Export Report
            </Button>
            <Link to="/inventory">
              <Button className="gap-2 bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(213_52%_30%)] hover:opacity-90">
                <Plus className="w-4 h-4" />
                Add Item
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {kpiData.map((kpi, index) => (
          <KPICard key={kpi.title} {...kpi} delay={index * 100} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <Card className="lg:col-span-1 animate-fade-in" style={{ animationDelay: '400ms' }}>
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
            <CardDescription>Common tasks at your fingertips</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <QuickAction
              title="Add Inventory"
              description="Add new items to stock"
              icon={Package}
              href="/inventory"
              variant="primary"
            />
            <QuickAction
              title="Create Order"
              description="Process a new order"
              icon={ShoppingCart}
              href="/orders"
            />
            <QuickAction
              title="View Reports"
              description="Analytics and insights"
              icon={BarChart3}
              href="/reports"
            />
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="lg:col-span-2 animate-fade-in" style={{ animationDelay: '500ms' }}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Recent Activity</CardTitle>
                <CardDescription>Latest updates from your business</CardDescription>
              </div>
              <Button variant="ghost" size="sm" className="text-[hsl(var(--accent))] hover:text-[hsl(var(--accent))]">
                View all
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              {recentActivities.map((activity, index) => (
                <ActivityItem key={index} {...activity} delay={index * 100} />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Stats Bar */}
      <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-[hsl(var(--primary))] via-[hsl(213_52%_30%)] to-[hsl(var(--primary))] text-primary-foreground relative overflow-hidden animate-fade-in" style={{ animationDelay: '600ms' }}>
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-[hsl(var(--accent))]/10 rounded-full blur-3xl" />
        </div>

        <div className="relative grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <p className="text-3xl font-bold">1,247</p>
            <p className="text-sm text-white/70">Products Listed</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold">89+</p>
            <p className="text-sm text-white/70">Active Customers</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold">24/7</p>
            <p className="text-sm text-white/70">System Uptime</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold">99.9%</p>
            <p className="text-sm text-white/70">Reliability</p>
          </div>
        </div>
      </div>

      {/* Convex Connection Status */}
      {numbers.length > 0 && (
        <div className="mt-6 text-center text-sm text-muted-foreground animate-fade-in">
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Connected to Convex • {numbers.length} data points synced
          </span>
        </div>
      )}
    </DashboardLayout>
  )
}
