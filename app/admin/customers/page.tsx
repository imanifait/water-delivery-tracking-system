"use client"

import { useData } from "@/lib/data-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { User, Mail, Phone, MapPin, Package, DollarSign } from "lucide-react"
import { mockUsers } from "@/lib/mock-data"

export default function AdminCustomersPage() {
  const { orders } = useData()
  const customers = mockUsers.filter((u) => u.role === "customer")

  const getCustomerStats = (customerId: string) => {
    const customerOrders = orders.filter((o) => o.customerId === customerId)
    const totalSpent = customerOrders.filter((o) => o.status === "delivered").reduce((sum, o) => sum + o.totalAmount, 0)
    return {
      totalOrders: customerOrders.length,
      totalSpent,
      pendingOrders: customerOrders.filter((o) => o.status !== "delivered" && o.status !== "cancelled").length,
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Customer Management</h1>
        <p className="text-muted-foreground">View and manage customer accounts</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {customers.map((customer) => {
          const stats = getCustomerStats(customer.id)
          return (
            <Card key={customer.id}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  {customer.name}
                </CardTitle>
                <CardDescription>Member since {new Date(customer.createdAt).toLocaleDateString()}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    {customer.email}
                  </div>
                  {customer.phone && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="h-4 w-4" />
                      {customer.phone}
                    </div>
                  )}
                  {customer.address && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {customer.address}
                    </div>
                  )}
                </div>

                <div className="border-t pt-4 space-y-3">
                  <h4 className="font-semibold text-sm">Order Statistics</h4>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <div className="flex items-center gap-1 text-muted-foreground mb-1">
                        <Package className="h-3 w-3" />
                        <span className="text-xs">Orders</span>
                      </div>
                      <div className="text-xl font-bold">{stats.totalOrders}</div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1 text-muted-foreground mb-1">
                        <DollarSign className="h-3 w-3" />
                        <span className="text-xs">Spent</span>
                      </div>
                      <div className="text-xl font-bold text-green-600">${stats.totalSpent.toFixed(0)}</div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1 text-muted-foreground mb-1">
                        <Package className="h-3 w-3" />
                        <span className="text-xs">Pending</span>
                      </div>
                      <div className="text-xl font-bold text-orange-600">{stats.pendingOrders}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
