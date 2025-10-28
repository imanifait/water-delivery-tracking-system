"use client"

import { useAuth } from "@/lib/auth-context"
import { useData } from "@/lib/data-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Package,
  MapPin,
  Phone,
  CheckCircle2,
  Clock,
  Navigation,
  AlertCircle,
  Truck,
  ArrowRight,
  Shield,
  QrCode,
} from "lucide-react"
import { useState } from "react"

export default function DriverDashboard() {
  const { user } = useAuth()
  const { getOrdersByDriver, updateOrderStatus, orders, verifyContainerSeal, addDeliveryProof } = useData()
  const [updatingOrder, setUpdatingOrder] = useState<string | null>(null)
  const [verifyDialogOpen, setVerifyDialogOpen] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null)
  const [sealCode, setSealCode] = useState("")

  const driverOrders = getOrdersByDriver(user!.id)
  const assignedOrders = orders.filter((order) => order.status === "assigned" && !order.driverId)

  const handleUpdateStatus = async (orderId: string, newStatus: "in-transit" | "delivered") => {
    setUpdatingOrder(orderId)
    await new Promise((resolve) => setTimeout(resolve, 500))
    updateOrderStatus(orderId, newStatus)
    setUpdatingOrder(null)
  }

  const handleVerifySeal = (orderId: string) => {
    setSelectedOrder(orderId)
    setVerifyDialogOpen(true)
  }

  const handleSealVerification = () => {
    if (selectedOrder && sealCode) {
      const order = orders.find((o) => o.id === selectedOrder)
      const container = order?.containers?.find((c) => c.sealCode === sealCode)
      if (container) {
        verifyContainerSeal(selectedOrder, container.serialNumber, user!.id)
        setSealCode("")
        setVerifyDialogOpen(false)
        setSelectedOrder(null)
      }
    }
  }

  const handleAddDeliveryProof = (orderId: string) => {
    const photoUrl = `https://placeholder.svg?height=400&width=600&query=delivery+proof+photo`
    addDeliveryProof(orderId, photoUrl)
  }

  const activeDeliveries = driverOrders.filter((order) => order.status === "in-transit")
  const completedToday = driverOrders.filter(
    (order) =>
      order.status === "delivered" && new Date(order.deliveredAt!).toDateString() === new Date().toDateString(),
  )

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">My Deliveries</h1>
        <p className="text-muted-foreground">Manage your assigned water delivery orders</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Active Deliveries</CardDescription>
            <CardTitle className="text-3xl">{activeDeliveries.length}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Truck className="h-4 w-4" />
              In transit
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Completed Today</CardDescription>
            <CardTitle className="text-3xl">{completedToday.length}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="h-4 w-4" />
              Delivered
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Total Assigned</CardDescription>
            <CardTitle className="text-3xl">{driverOrders.length}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Package className="h-4 w-4" />
              All orders
            </div>
          </CardContent>
        </Card>
      </div>

      {activeDeliveries.length === 0 && driverOrders.length === 0 && (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>No deliveries assigned yet. Check back soon for new orders!</AlertDescription>
        </Alert>
      )}

      {activeDeliveries.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Truck className="h-5 w-5 text-primary" />
            Active Deliveries
          </h2>
          <div className="space-y-4">
            {activeDeliveries.map((order) => (
              <Card key={order.id} className="border-primary">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        Order #{order.id}
                        <Badge className="bg-orange-500">In Transit</Badge>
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
                      <p className="text-sm text-muted-foreground mb-2">{order.customerAddress}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="h-4 w-4" />
                        {order.customerPhone}
                      </div>
                    </div>
                  </div>

                  {order.containers && order.containers.length > 0 && (
                    <div className="border-t pt-4">
                      <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm">
                        <Shield className="h-4 w-4" />
                        Container Seals ({order.containers.filter((c) => c.sealStatus === "verified").length}/
                        {order.containers.length} verified)
                      </h4>
                      <div className="grid grid-cols-2 gap-2">
                        {order.containers.slice(0, 4).map((container, idx) => (
                          <div
                            key={idx}
                            className="text-xs p-2 rounded border bg-muted/50 flex items-center justify-between"
                          >
                            <div>
                              <div className="font-mono">{container.serialNumber}</div>
                              <div className="text-muted-foreground">{container.size}</div>
                            </div>
                            {container.sealStatus === "verified" ? (
                              <CheckCircle2 className="h-4 w-4 text-green-500" />
                            ) : (
                              <Shield className="h-4 w-4 text-muted-foreground" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {order.notes && (
                    <div className="border-t pt-4">
                      <h4 className="font-semibold mb-1 text-sm">Delivery Notes</h4>
                      <p className="text-sm text-muted-foreground">{order.notes}</p>
                    </div>
                  )}

                  <div className="flex gap-2 pt-4 border-t">
                    <Button
                      variant="outline"
                      className="flex-1 gap-2 bg-transparent"
                      onClick={() => window.open(`https://maps.google.com/?q=${order.customerAddress}`, "_blank")}
                    >
                      <Navigation className="h-4 w-4" />
                      Navigate
                    </Button>
                    <Dialog open={verifyDialogOpen} onOpenChange={setVerifyDialogOpen}>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          className="gap-2 bg-transparent"
                          onClick={() => handleVerifySeal(order.id)}
                        >
                          <QrCode className="h-4 w-4" />
                          Verify Seal
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Verify Container Seal</DialogTitle>
                          <DialogDescription>
                            Scan or enter the seal code to verify container integrity
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="sealCode">Seal Code</Label>
                            <Input
                              id="sealCode"
                              placeholder="SEAL-XXXXXXXX"
                              value={sealCode}
                              onChange={(e) => setSealCode(e.target.value)}
                            />
                          </div>
                          <Button onClick={handleSealVerification} className="w-full">
                            Verify Seal
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                    <Button
                      className="flex-1 gap-2"
                      onClick={() => {
                        handleAddDeliveryProof(order.id)
                        handleUpdateStatus(order.id, "delivered")
                      }}
                      disabled={updatingOrder === order.id}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      {updatingOrder === order.id ? "Updating..." : "Mark Delivered"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {driverOrders.filter((order) => order.status === "assigned").length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            Assigned Orders
          </h2>
          <div className="space-y-4">
            {driverOrders
              .filter((order) => order.status === "assigned")
              .map((order) => (
                <Card key={order.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          Order #{order.id}
                          <Badge variant="secondary">Assigned</Badge>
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
                        <p className="text-sm text-muted-foreground mb-2">{order.customerAddress}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Phone className="h-4 w-4" />
                          {order.customerPhone}
                        </div>
                      </div>
                    </div>

                    {order.notes && (
                      <div className="border-t pt-4">
                        <h4 className="font-semibold mb-1 text-sm">Delivery Notes</h4>
                        <p className="text-sm text-muted-foreground">{order.notes}</p>
                      </div>
                    )}

                    <div className="pt-4 border-t">
                      <Button
                        className="w-full gap-2"
                        onClick={() => handleUpdateStatus(order.id, "in-transit")}
                        disabled={updatingOrder === order.id}
                      >
                        <ArrowRight className="h-4 w-4" />
                        {updatingOrder === order.id ? "Starting..." : "Start Delivery"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      )}
    </div>
  )
}
