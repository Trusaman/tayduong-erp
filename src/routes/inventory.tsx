import { createFileRoute } from '@tanstack/react-router'
import { useMutation, useQuery } from 'convex/react'
import { useForm } from '@tanstack/react-form'
import { api } from '../../convex/_generated/api'
import { Button } from '~/components/ui/button'
import { Input } from '~/components/ui/input'
import { Label } from '~/components/ui/label'
import { Textarea } from '~/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '~/components/ui/select'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '~/components/ui/card'
import { DashboardLayout } from '~/components/layout'
import {
  Package,
  Sparkles,
  CheckCircle2,
  Plus,
  TrendingUp,
  DollarSign,
  Boxes,
  AlertTriangle,
  Search,
  Filter,
} from 'lucide-react'
import { useState } from 'react'
import { cn } from '~/lib/utils'

export const Route = createFileRoute('/inventory')({
  component: InventoryPage,
})

const categories = [
  { value: 'raw-materials', label: 'Raw Materials', icon: '🔩' },
  { value: 'finished-goods', label: 'Finished Goods', icon: '📦' },
  { value: 'packaging', label: 'Packaging', icon: '🎁' },
  { value: 'equipment', label: 'Equipment', icon: '⚙️' },
  { value: 'consumables', label: 'Consumables', icon: '🧴' },
]

// Stats Card Component
function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  trendUp,
  color,
}: {
  title: string
  value: string | number
  icon: React.ComponentType<{ className?: string }>
  trend?: string
  trendUp?: boolean
  color: 'navy' | 'gold' | 'emerald' | 'orange'
}) {
  const colorClasses = {
    navy: 'from-[hsl(213_52%_24%)] to-[hsl(213_52%_35%)]',
    gold: 'from-[hsl(43_68%_52%)] to-[hsl(40_72%_45%)]',
    emerald: 'from-emerald-500 to-teal-600',
    orange: 'from-orange-500 to-amber-600',
  }

  return (
    <Card className="overflow-hidden border-border/50 shadow-lg hover:shadow-xl transition-all duration-300">
      <CardContent className="p-0">
        <div className="flex items-stretch">
          <div
            className={cn(
              'w-2 bg-gradient-to-b',
              colorClasses[color]
            )}
          />
          <div className="flex-1 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {title}
                </p>
                <p className="text-2xl font-bold text-foreground mt-1">
                  {value}
                </p>
                {trend && (
                  <p
                    className={cn(
                      'text-xs font-medium mt-1 flex items-center gap-1',
                      trendUp ? 'text-emerald-600' : 'text-red-500'
                    )}
                  >
                    {trendUp ? '↑' : '↓'} {trend}
                  </p>
                )}
              </div>
              <div
                className={cn(
                  'w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br',
                  colorClasses[color]
                )}
              >
                <Icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function InventoryPage() {
  const createInventory = useMutation(api.inventory.create)
  const inventoryItems = useQuery(api.inventory.list, {}) ?? []
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  const form = useForm({
    defaultValues: {
      name: '',
      sku: '',
      category: '',
      quantity: 0,
      unitPrice: 0,
      description: '',
    },
    onSubmit: async ({ value }) => {
      setIsSubmitting(true)
      try {
        await createInventory({
          name: value.name,
          sku: value.sku,
          category: value.category,
          quantity: value.quantity,
          unitPrice: value.unitPrice,
          description: value.description || undefined,
        })
        setSubmitSuccess(true)
        form.reset()
        setShowForm(false)
        setTimeout(() => setSubmitSuccess(false), 3000)
      } catch (error) {
        console.error('Failed to create inventory:', error)
      } finally {
        setIsSubmitting(false)
      }
    },
  })

  // Calculate stats
  const totalItems = inventoryItems.length
  const totalValue = inventoryItems.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  )
  const lowStockItems = inventoryItems.filter((item) => item.quantity < 10).length
  const totalQuantity = inventoryItems.reduce((sum, item) => sum + item.quantity, 0)

  // Filter inventory items
  const filteredItems = inventoryItems.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0,
    }).format(value)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-fade-in">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[hsl(213_52%_24%)] to-[hsl(213_52%_35%)] flex items-center justify-center shadow-navy">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Inventory Management</h1>
              <p className="text-muted-foreground text-sm">
                Manage your products and stock levels
              </p>
            </div>
          </div>
          <Button
            onClick={() => setShowForm(!showForm)}
            className={cn(
              'h-11 px-6 font-semibold',
              showForm
                ? 'bg-muted text-foreground hover:bg-muted/80'
                : 'bg-gradient-to-r from-[hsl(213_52%_24%)] to-[hsl(213_52%_35%)] text-white'
            )}
          >
            {showForm ? (
              'Cancel'
            ) : (
              <>
                <Plus className="w-5 h-5 mr-2" />
                Add Item
              </>
            )}
          </Button>
        </div>

        {/* Success Message */}
        {submitSuccess && (
          <div className="p-4 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 rounded-xl flex items-center gap-3 animate-fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span className="text-emerald-700 dark:text-emerald-300 font-medium">
              Inventory item created successfully!
            </span>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in">
          <StatCard
            title="Total Items"
            value={totalItems}
            icon={Boxes}
            trend="+12% from last month"
            trendUp={true}
            color="navy"
          />
          <StatCard
            title="Total Value"
            value={formatCurrency(totalValue)}
            icon={DollarSign}
            trend="+8% from last month"
            trendUp={true}
            color="gold"
          />
          <StatCard
            title="Total Quantity"
            value={totalQuantity.toLocaleString()}
            icon={TrendingUp}
            color="emerald"
          />
          <StatCard
            title="Low Stock"
            value={lowStockItems}
            icon={AlertTriangle}
            color="orange"
          />
        </div>

        {/* Add Item Form (Collapsible) */}
        {showForm && (
          <Card className="animate-fade-in border-border shadow-lg">
            <CardHeader className="border-b border-border bg-muted/30">
              <CardTitle className="flex items-center gap-2 text-lg text-foreground">
                <Sparkles className="w-5 h-5 text-[hsl(43_68%_52%)]" />
                Add New Item
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Fill in the details to add a new inventory item
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  void form.handleSubmit()
                }}
                className="space-y-6"
              >
                {/* Product Name */}
                <form.Field
                  name="name"
                  validators={{
                    onChange: ({ value }) =>
                      !value
                        ? 'Product name is required'
                        : value.length < 2
                          ? 'Name must be at least 2 characters'
                          : undefined,
                  }}
                >
                  {(field) => (
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-semibold text-foreground">
                        Product Name <span className="text-[hsl(43_68%_52%)]">*</span>
                      </Label>
                      <Input
                        id="name"
                        placeholder="Enter product name"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        className="h-11 bg-background text-foreground placeholder:text-muted-foreground border-border focus:border-[hsl(43_68%_52%)] focus:ring-[hsl(43_68%_52%)]/20"
                      />
                      {field.state.meta.errors?.length > 0 && (
                        <p className="text-sm text-red-500 font-medium">
                          {field.state.meta.errors[0]}
                        </p>
                      )}
                    </div>
                  )}
                </form.Field>

                {/* SKU and Category Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* SKU */}
                  <form.Field
                    name="sku"
                    validators={{
                      onChange: ({ value }) =>
                        !value
                          ? 'SKU is required'
                          : !/^[A-Za-z0-9-]+$/.test(value)
                            ? 'SKU can only contain letters, numbers, and dashes'
                            : undefined,
                    }}
                  >
                    {(field) => (
                      <div className="space-y-2">
                        <Label htmlFor="sku" className="text-sm font-semibold text-foreground">
                          SKU <span className="text-[hsl(43_68%_52%)]">*</span>
                        </Label>
                        <Input
                          id="sku"
                          placeholder="e.g., PROD-001"
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(e) =>
                            field.handleChange(e.target.value.toUpperCase())
                          }
                          className="h-11 bg-background text-foreground placeholder:text-muted-foreground border-border focus:border-[hsl(43_68%_52%)] focus:ring-[hsl(43_68%_52%)]/20"
                        />
                        {field.state.meta.errors?.length > 0 && (
                          <p className="text-sm text-red-500 font-medium">
                            {field.state.meta.errors[0]}
                          </p>
                        )}
                      </div>
                    )}
                  </form.Field>

                  {/* Category */}
                  <form.Field
                    name="category"
                    validators={{
                      onChange: ({ value }) =>
                        !value ? 'Category is required' : undefined,
                    }}
                  >
                    {(field) => (
                      <div className="space-y-2">
                        <Label htmlFor="category" className="text-sm font-semibold text-foreground">
                          Category <span className="text-[hsl(43_68%_52%)]">*</span>
                        </Label>
                        <Select
                          value={field.state.value}
                          onValueChange={field.handleChange}
                        >
                          <SelectTrigger className="h-11 bg-background text-foreground border-border focus:border-[hsl(43_68%_52%)] focus:ring-[hsl(43_68%_52%)]/20">
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map((cat) => (
                              <SelectItem key={cat.value} value={cat.value}>
                                <span className="flex items-center gap-2">
                                  <span>{cat.icon}</span>
                                  <span>{cat.label}</span>
                                </span>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {field.state.meta.errors?.length > 0 && (
                          <p className="text-sm text-red-500 font-medium">
                            {field.state.meta.errors[0]}
                          </p>
                        )}
                      </div>
                    )}
                  </form.Field>
                </div>

                {/* Quantity and Price Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Quantity */}
                  <form.Field
                    name="quantity"
                    validators={{
                      onChange: ({ value }) =>
                        value < 0
                          ? 'Quantity cannot be negative'
                          : !Number.isInteger(value)
                            ? 'Quantity must be a whole number'
                            : undefined,
                    }}
                  >
                    {(field) => (
                      <div className="space-y-2">
                        <Label htmlFor="quantity" className="text-sm font-semibold text-foreground">
                          Quantity <span className="text-[hsl(43_68%_52%)]">*</span>
                        </Label>
                        <Input
                          id="quantity"
                          type="number"
                          min="0"
                          step="1"
                          placeholder="0"
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(e) =>
                            field.handleChange(parseInt(e.target.value) || 0)
                          }
                          className="h-11 bg-background text-foreground placeholder:text-muted-foreground border-border focus:border-[hsl(43_68%_52%)] focus:ring-[hsl(43_68%_52%)]/20"
                        />
                        {field.state.meta.errors?.length > 0 && (
                          <p className="text-sm text-red-500 font-medium">
                            {field.state.meta.errors[0]}
                          </p>
                        )}
                      </div>
                    )}
                  </form.Field>

                  {/* Unit Price */}
                  <form.Field
                    name="unitPrice"
                    validators={{
                      onChange: ({ value }) =>
                        value < 0 ? 'Price cannot be negative' : undefined,
                    }}
                  >
                    {(field) => (
                      <div className="space-y-2">
                        <Label htmlFor="unitPrice" className="text-sm font-semibold text-foreground">
                          Unit Price (VND) <span className="text-[hsl(43_68%_52%)]">*</span>
                        </Label>
                        <Input
                          id="unitPrice"
                          type="number"
                          min="0"
                          step="1000"
                          placeholder="0"
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(e) =>
                            field.handleChange(parseFloat(e.target.value) || 0)
                          }
                          className="h-11 bg-background text-foreground placeholder:text-muted-foreground border-border focus:border-[hsl(43_68%_52%)] focus:ring-[hsl(43_68%_52%)]/20"
                        />
                        {field.state.meta.errors?.length > 0 && (
                          <p className="text-sm text-red-500 font-medium">
                            {field.state.meta.errors[0]}
                          </p>
                        )}
                      </div>
                    )}
                  </form.Field>
                </div>

                {/* Description */}
                <form.Field name="description">
                  {(field) => (
                    <div className="space-y-2">
                      <Label htmlFor="description" className="text-sm font-semibold text-foreground">
                        Description{' '}
                        <span className="text-muted-foreground font-normal">
                          (optional)
                        </span>
                      </Label>
                      <Textarea
                        id="description"
                        placeholder="Enter product description..."
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        rows={3}
                        className="resize-none bg-background text-foreground placeholder:text-muted-foreground border-border focus:border-[hsl(43_68%_52%)] focus:ring-[hsl(43_68%_52%)]/20"
                      />
                    </div>
                  )}
                </form.Field>

                {/* Submit Button */}
                <div className="pt-4 border-t border-border">
                  <form.Subscribe
                    selector={(state) => [state.canSubmit, state.isSubmitting]}
                  >
                    {([canSubmit]) => (
                      <Button
                        type="submit"
                        size="lg"
                        className={cn(
                          'w-full h-12 text-base font-semibold',
                          'bg-gradient-to-r from-[hsl(213_52%_24%)] to-[hsl(213_52%_35%)]',
                          'hover:opacity-90 transition-all duration-300',
                          'shadow-navy hover:shadow-lg text-white'
                        )}
                        disabled={!canSubmit || isSubmitting}
                      >
                        {isSubmitting ? (
                          <span className="flex items-center gap-2">
                            <svg
                              className="animate-spin h-5 w-5"
                              viewBox="0 0 24 24"
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                                fill="none"
                              />
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                              />
                            </svg>
                            Creating...
                          </span>
                        ) : (
                          <span className="flex items-center gap-2">
                            <Plus className="w-5 h-5" />
                            Add Inventory Item
                          </span>
                        )}
                      </Button>
                    )}
                  </form.Subscribe>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Inventory List */}
        <Card className="animate-fade-in border-border shadow-lg">
          <CardHeader className="border-b border-border">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle className="text-lg text-foreground">Inventory Items</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {filteredItems.length} items found
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search items..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 h-10 w-64 bg-background text-foreground placeholder:text-muted-foreground border-border"
                  />
                </div>
                <Button variant="outline" size="icon" className="h-10 w-10">
                  <Filter className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {filteredItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                  <Package className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  No inventory items
                </h3>
                <p className="text-muted-foreground text-sm max-w-sm">
                  {searchTerm
                    ? 'No items match your search. Try a different term.'
                    : 'Get started by adding your first inventory item.'}
                </p>
                {!searchTerm && !showForm && (
                  <Button
                    onClick={() => setShowForm(true)}
                    className="mt-4 bg-gradient-to-r from-[hsl(213_52%_24%)] to-[hsl(213_52%_35%)] text-white"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add First Item
                  </Button>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Product
                      </th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        SKU
                      </th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Category
                      </th>
                      <th className="text-right px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Quantity
                      </th>
                      <th className="text-right px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Unit Price
                      </th>
                      <th className="text-right px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Total Value
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredItems.map((item) => (
                      <tr
                        key={item._id}
                        className="hover:bg-muted/30 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[hsl(213_52%_24%)] to-[hsl(213_52%_35%)] flex items-center justify-center">
                              <Package className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <p className="font-medium text-foreground">
                                {item.name}
                              </p>
                              {item.description && (
                                <p className="text-xs text-muted-foreground truncate max-w-[200px]">
                                  {item.description}
                                </p>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="font-mono text-sm text-foreground bg-muted px-2 py-1 rounded">
                            {item.sku}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-foreground capitalize">
                            {item.category.replace('-', ' ')}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <span
                            className={cn(
                              'font-semibold',
                              item.quantity < 10
                                ? 'text-orange-600'
                                : 'text-foreground'
                            )}
                          >
                            {item.quantity.toLocaleString()}
                          </span>
                          {item.quantity < 10 && (
                            <span className="ml-2 text-xs text-orange-600 font-medium">
                              Low
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-right text-foreground">
                          {formatCurrency(item.unitPrice)}
                        </td>
                        <td className="px-6 py-4 text-right font-semibold text-foreground">
                          {formatCurrency(item.quantity * item.unitPrice)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
