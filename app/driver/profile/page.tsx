"use client"

import { useAuth } from "@/lib/auth-context"
import { useData } from "@/lib/data-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { User, Mail, Phone, Truck, Calendar, Package, CheckCircle2 } from "lucide-react"

export default function DriverProfilePage() {
  const { user } = useAuth()
  const { getOrdersByDriver, drivers } = useData()
  const driverData = drivers.find((d) => d.id === user?.id)
  const orders = getOrdersByDriver(user!.id)
  const completedOrders = orders.filter((order) => order.status === "delivered")

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">My Profile</h1>
        <p className="text-muted-foreground">View your driver information and statistics</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Driver Details</CardTitle>
              <CardDescription>Your personal and vehicle information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-muted-foreground">
                  <User className="h-4 w-4" />
                  Full Name
                </Label>
                <p className="text-lg font-medium">{user?.name}</p>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  Email Address
                </Label>
                <p className="text-lg font-medium">{user?.email}</p>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  Phone Number
                </Label>
                <p className="text-lg font-medium">{driverData?.phone || "Not provided"}</p>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-muted-foreground">
                  <Truck className="h-4 w-4" />
                  Vehicle Number
                </Label>
                <p className="text-lg font-medium">{driverData?.vehicleNumber || "Not assigned"}</p>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  Member Since
                </Label>
                <p className="text-lg font-medium">{new Date(user?.createdAt || "").toLocaleDateString()}</p>
              </div>

              <div className="space-y-2">
                <Label className="text-muted-foreground">Status</Label>
                <div>
                  <Badge
                    className={
                      driverData?.status === "available"
                        ? "bg-green-500"
                        : driverData?.status === "busy"
                          ? "bg-orange-500"
                          : "bg-gray-500"
                    }
                  >
                    {driverData?.status || "Unknown"}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Statistics</CardTitle>
              <CardDescription>Your delivery performance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Package className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Total Deliveries</span>
                </div>
                <span className="text-2xl font-bold">{orders.length}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Completed</span>
                </div>
                <span className="text-2xl font-bold text-green-600">{completedOrders.length}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Active</span>
                </div>
                <span className="text-2xl font-bold text-orange-600">
                  {orders.filter((o) => o.status === "in-transit").length}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
