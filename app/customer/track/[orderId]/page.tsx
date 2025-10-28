"use client"

import { useParams } from "next/navigation"
import { useData } from "@/lib/data-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { OrderTrackingMap } from "@/components/order-tracking-map"
import { ArrowLeft, Package, MapPin, Phone, User, Shield, Camera, CheckCircle2, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function TrackOrderPage() {
  const params = useParams()
  const orderId = params.orderId as string
  const { orders } = useData()
  const order = orders.find((o) => o.id === orderId)

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Package className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">Order not found</h3>
            <p className="text-muted-foreground mb-4">The order you're looking for doesn't exist</p>
            <Link href="/customer/orders">
              <Button>Back to Orders</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href="/customer/orders">
          <Button variant="ghost" className="gap-2 mb-4">
            <ArrowLeft className="h-4 w-4" />
            Back to Orders
          </Button>
        </Link>
        <h1 className="text-3xl font-bold mb-2">Track Order #{order.id}</h1>
        <p className="text-muted-foreground">Real-time tracking for your water delivery</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <OrderTrackingMap order={order} />

          {order.containers && order.containers.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Container Accountability
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {order.containers.map((container, idx) => (
                    <div key={idx} className="border rounded-lg p-3 space-y-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="font-semibold text-sm">{container.productName}</div>
                          <div className="text-xs text-muted-foreground font-mono">{container.serialNumber}</div>
                        </div>
                        <Badge
                          variant={
                            container.sealStatus === "verified"
                              ? "default"
                              : container.sealStatus === "intact"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {container.sealStatus === "verified" && <CheckCircle2 className="h-3 w-3 mr-1" />}
                          {container.sealStatus === "broken" && <AlertCircle className="h-3 w-3 mr-1" />}
                          {container.sealStatus.charAt(0).toUpperCase() + container.sealStatus.slice(1)}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Seal Code:</span>
                        <span className="font-mono">{container.sealCode}</span>
                      </div>
                      {container.verifiedAt && (
                        <div className="text-xs text-muted-foreground">
                          Verified: {new Date(container.verifiedAt).toLocaleString()}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {order.deliveryProof && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="h-5 w-5" />
                  Delivery Proof
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {order.deliveryProof.photoUrl && (
                    <div>
                      <img
                        src={order.deliveryProof.photoUrl || "/placeholder.svg"}
                        alt="Delivery proof"
                        className="w-full rounded-lg border"
                      />
                    </div>
                  )}
                  <div className="text-sm text-muted-foreground">
                    Verified at: {new Date(order.deliveryProof.verifiedAt).toLocaleString()}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Order Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Order ID</p>
                <p className="font-semibold">{order.id}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Price Breakdown</p>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal:</span>
                    <span className="font-medium">KES {(order.subtotal ?? order.totalAmount * 0.85).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery Fee:</span>
                    <span className="font-medium">
                      KES {(order.deliveryFee ?? order.totalAmount * 0.15).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t pt-1 mt-1">
                    <span className="font-semibold">Total:</span>
                    <span className="font-bold text-primary">KES {order.totalAmount.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Products</p>
                <div className="space-y-1">
                  {order.products.map((product, idx) => (
                    <div key={idx} className="text-sm flex justify-between">
                      <span>
                        {product.productName} x {product.quantity}
                      </span>
                      <span className="font-medium">KES {(product.price * product.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Delivery Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Delivery Address</p>
                <p className="text-sm">{order.customerAddress}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1 flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Contact Number
                </p>
                <p className="text-sm">{order.customerPhone}</p>
              </div>
              {order.driverName && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1 flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Driver
                  </p>
                  <p className="text-sm font-medium">{order.driverName}</p>
                </div>
              )}
              {order.estimatedDelivery && order.status !== "delivered" && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Estimated Delivery</p>
                  <p className="text-sm font-medium">{new Date(order.estimatedDelivery).toLocaleString()}</p>
                  {order.isDelayed && (
                    <Badge variant="destructive" className="mt-2">
                      Delayed: {order.delayReason}
                    </Badge>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
