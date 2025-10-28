"use client"

import { useData } from "@/lib/data-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Truck, Mail, Phone, Package } from "lucide-react"

export default function AdminDriversPage() {
  const { drivers, orders } = useData()

  const getDriverStats = (driverId: string) => {
    const driverOrders = orders.filter((o) => o.driverId === driverId)
    const completed = driverOrders.filter((o) => o.status === "delivered").length
    const active = driverOrders.filter((o) => o.status === "in-transit").length
    return { total: driverOrders.length, completed, active }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Driver Management</h1>
        <p className="text-muted-foreground">Manage and monitor delivery drivers</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {drivers.map((driver) => {
          const stats = getDriverStats(driver.id)
          return (
            <Card key={driver.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {driver.name}
                      <Badge
                        className={
                          driver.status === "available"
                            ? "bg-green-500"
                            : driver.status === "busy"
                              ? "bg-orange-500"
                              : "bg-gray-500"
                        }
                      >
                        {driver.status}
                      </Badge>
                    </CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-2">
                      <Truck className="h-4 w-4" />
                      {driver.vehicleNumber}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    {driver.email}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    {driver.phone}
                  </div>
                </div>

                <div className="border-t pt-4 space-y-2">
                  <h4 className="font-semibold text-sm">Statistics</h4>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                      <div className="text-2xl font-bold">{stats.total}</div>
                      <div className="text-xs text-muted-foreground">Total</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-orange-600">{stats.active}</div>
                      <div className="text-xs text-muted-foreground">Active</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
                      <div className="text-xs text-muted-foreground">Done</div>
                    </div>
                  </div>
                </div>

                {driver.assignedOrders.length > 0 && (
                  <div className="border-t pt-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Package className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">
                        {driver.assignedOrders.length} assigned order{driver.assignedOrders.length !== 1 ? "s" : ""}
                      </span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
