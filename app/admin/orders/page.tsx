"use client"

import { useState } from "react"
import { useData } from "@/lib/data-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Package, MapPin, Phone, User, Truck } from "lucide-react"

const statusConfig = {
  pending: { label: "Pending", color: "bg-yellow-500" },
  confirmed: { label: "Confirmed", color: "bg-blue-500" },
  assigned: { label: "Assigned", color: "bg-purple-500" },
  "in-transit": { label: "In Transit", color: "bg-orange-500" },
  delivered: { label: "Delivered", color: "bg-green-500" },
  cancelled: { label: "Cancelled", color: "bg-red-500" },
}

export default function AdminOrdersPage() {
  const { orders, drivers, updateOrderStatus } = useData()
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [assigningOrder, setAssigningOrder] = useState<string | null>(null)

  const filteredOrders = filterStatus === "all" ? orders : orders.filter((o) => o.status === filterStatus)

  const handleAssignDriver = (orderId: string, driverId: string) => {
    setAssigningOrder(orderId)
    setTimeout(() => {
      updateOrderStatus(orderId, "assigned", driverId)
      setAssigningOrder(null)
    }, 500)
  }

  const handleConfirmOrder = (orderId: string) => {
    updateOrderStatus(orderId, "confirmed")
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Order Management</h1>
        <p className="text-muted-foreground">Manage and track all water delivery orders</p>
      </div>

      <div className="mb-6 flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Filter by status:</span>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Orders</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="confirmed">Confirmed</SelectItem>
              <SelectItem value="assigned">Assigned</SelectItem>
              <SelectItem value="in-transit">In Transit</SelectItem>
              <SelectItem value="delivered">Delivered</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="text-sm text-muted-foreground">
          Showing {filteredOrders.length} of {orders.length} orders
        </div>
      </div>

      <div className="space-y-4">
        {filteredOrders.map((order) => (
          <Card key={order.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    Order #{order.id}
                    <Badge variant="secondary" className="gap-1">
                      <div className={`h-2 w-2 rounded-full ${statusConfig[order.status].color}`} />
                      {statusConfig[order.status].label}
                    </Badge>
                  </CardTitle>
                  <CardDescription>
                    Placed on {new Date(order.createdAt).toLocaleDateString()} at{" "}
                    {new Date(order.createdAt).toLocaleTimeString()}
                  </CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">KES {order.totalAmount.toFixed(2)}</div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm">
                    <User className="h-4 w-4" />
                    Customer
                  </h4>
                  <p className="text-sm font-medium">{order.customerName}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                    <Phone className="h-3 w-3" />
                    {order.customerPhone}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4" />
                    Delivery Address
                  </h4>
                  <p className="text-sm text-muted-foreground">{order.customerAddress}</p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm">
                    <Package className="h-4 w-4" />
                    Products
                  </h4>
                  <div className="space-y-1">
                    {order.products.map((product, idx) => (
                      <div key={idx} className="text-sm text-muted-foreground">
                        {product.productName} x {product.quantity}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {order.notes && (
                <div className="border-t pt-4">
                  <h4 className="font-semibold mb-1 text-sm">Delivery Notes</h4>
                  <p className="text-sm text-muted-foreground">{order.notes}</p>
                </div>
              )}

              {order.driverName && (
                <div className="border-t pt-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Truck className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Assigned Driver:</span>
                    <span className="font-medium">{order.driverName}</span>
                  </div>
                </div>
              )}

              {order.status === "pending" && (
                <div className="border-t pt-4 flex gap-2">
                  <Button onClick={() => handleConfirmOrder(order.id)} className="flex-1">
                    Confirm Order
                  </Button>
                </div>
              )}

              {(order.status === "confirmed" || order.status === "pending") && (
                <div className="border-t pt-4">
                  <div className="flex items-center gap-2">
                    <Select
                      onValueChange={(driverId) => handleAssignDriver(order.id, driverId)}
                      disabled={assigningOrder === order.id}
                    >
                      <SelectTrigger className="flex-1">
                        <SelectValue placeholder="Assign to driver..." />
                      </SelectTrigger>
                      <SelectContent>
                        {drivers
                          .filter((d) => d.status === "available")
                          .map((driver) => (
                            <SelectItem key={driver.id} value={driver.id}>
                              {driver.name} - {driver.vehicleNumber}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
