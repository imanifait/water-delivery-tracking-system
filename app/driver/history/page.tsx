"use client"

import { useAuth } from "@/lib/auth-context"
import { useData } from "@/lib/data-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Package, MapPin, CheckCircle2, Calendar } from "lucide-react"

export default function DriverHistoryPage() {
  const { user } = useAuth()
  const { getOrdersByDriver } = useData()
  const orders = getOrdersByDriver(user!.id)
  const deliveredOrders = orders.filter((order) => order.status === "delivered")

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Delivery History</h1>
        <p className="text-muted-foreground">View your completed deliveries</p>
      </div>

      {deliveredOrders.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Package className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No completed deliveries yet</h3>
            <p className="text-muted-foreground">Your delivery history will appear here</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {deliveredOrders.map((order) => (
            <Card key={order.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      Order #{order.id}
                      <Badge className="bg-green-500 gap-1">
                        <CheckCircle2 className="h-3 w-3" />
                        Delivered
                      </Badge>
                    </CardTitle>
                    <CardDescription>{order.customerName}</CardDescription>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-primary">KES {order.totalAmount.toFixed(2)}</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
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

                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4" />
                      Delivery Address
                    </h4>
                    <p className="text-sm text-muted-foreground">{order.customerAddress}</p>
                  </div>
                </div>

                <div className="border-t pt-4 flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  Delivered on {new Date(order.deliveredAt!).toLocaleDateString()} at{" "}
                  {new Date(order.deliveredAt!).toLocaleTimeString()}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
