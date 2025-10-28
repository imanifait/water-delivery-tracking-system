"use client"

import { useData } from "@/lib/data-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Package,
  Truck,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Activity,
  Users,
  Droplet,
} from "lucide-react"
import { Bar, BarChart, Area, AreaChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function AdminDashboard() {
  const { orders, drivers, products } = useData()

  const totalOrders = orders.length
  const pendingOrders = orders.filter((o) => o.status === "pending" || o.status === "confirmed").length
  const inTransitOrders = orders.filter((o) => o.status === "in-transit").length
  const completedOrders = orders.filter((o) => o.status === "delivered").length
  const totalRevenue = orders
    .filter((o) => o.status === "delivered" && typeof o.totalAmount === "number" && !isNaN(o.totalAmount))
    .reduce((sum, o) => sum + o.totalAmount, 0)
  const activeDrivers = drivers.filter((d) => d.status === "available" || d.status === "busy").length
  const busyDrivers = drivers.filter((d) => d.status === "busy").length
  const availableDrivers = drivers.filter((d) => d.status === "available").length

  // Calculate inventory metrics
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0)
  const lowStockProducts = products.filter((p) => p.stock < 20).length
  const avgDeliveryTime = "45 min"
  const completionRate = totalOrders > 0 ? ((completedOrders / totalOrders) * 100).toFixed(1) : "0"

  const recentOrders = orders.slice(0, 6)

  const ordersByStatus = [
    { status: "Pending", count: orders.filter((o) => o.status === "pending").length },
    { status: "Confirmed", count: orders.filter((o) => o.status === "confirmed").length },
    { status: "Assigned", count: orders.filter((o) => o.status === "assigned").length },
    { status: "In Transit", count: inTransitOrders },
    { status: "Delivered", count: completedOrders },
  ]

  const hourlyOrders = [
    { hour: "8AM", orders: 5, revenue: 3250 },
    { hour: "10AM", orders: 12, revenue: 7800 },
    { hour: "12PM", orders: 18, revenue: 11700 },
    { hour: "2PM", orders: 15, revenue: 9750 },
    { hour: "4PM", orders: 22, revenue: 14300 },
    { hour: "6PM", orders: 16, revenue: 10400 },
  ]

  const driverUtilization = [
    { name: "Available", value: availableDrivers, color: "hsl(var(--chart-1))" },
    { name: "Busy", value: busyDrivers, color: "hsl(var(--chart-2))" },
    { name: "Off Duty", value: drivers.filter((d) => d.status === "offline").length, color: "hsl(var(--muted))" },
  ]

  const avgOrderValue = completedOrders > 0 ? (totalRevenue / completedOrders).toFixed(2) : "0"

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Operations Dashboard</h1>
          <p className="text-muted-foreground flex items-center gap-2">
            <Activity className="h-4 w-4 text-green-500 animate-pulse" />
            Real-time monitoring of water delivery operations
          </p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="text-green-600 border-green-600">
            <div className="h-2 w-2 rounded-full bg-green-600 mr-2 animate-pulse" />
            System Online
          </Badge>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="border-l-4 border-l-primary">
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <Package className="h-4 w-4" />
              Total Orders
            </CardDescription>
            <CardTitle className="text-3xl">{totalOrders}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Completion Rate</span>
                <span className="font-medium text-green-600">{completionRate}%</span>
              </div>
              <Progress value={Number.parseFloat(completionRate)} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Active Orders
            </CardDescription>
            <CardTitle className="text-3xl">{pendingOrders + inTransitOrders}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">In Transit</span>
                <span className="font-medium">{inTransitOrders}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Pending</span>
                <span className="font-medium">{pendingOrders}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Total Revenue
            </CardDescription>
            <CardTitle className="text-3xl">KES {totalRevenue.toLocaleString()}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-green-600 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              <span>+12.5% from last week</span>
            </div>
            <div className="text-xs text-muted-foreground mt-1">Avg: KES {avgOrderValue} per order</div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <Truck className="h-4 w-4" />
              Driver Fleet
            </CardDescription>
            <CardTitle className="text-3xl">
              {activeDrivers}/{drivers.length}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Available</span>
                <span className="font-medium text-green-600">{availableDrivers}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">On Delivery</span>
                <span className="font-medium text-orange-600">{busyDrivers}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <Droplet className="h-4 w-4" />
              Inventory Status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold">{totalStock}</span>
                <span className="text-sm text-muted-foreground">Total Units</span>
              </div>
              {lowStockProducts > 0 && (
                <div className="flex items-center gap-2 text-sm text-orange-600">
                  <AlertTriangle className="h-4 w-4" />
                  <span>{lowStockProducts} products low stock</span>
                </div>
              )}
              <div className="space-y-2">
                {products.map((product) => (
                  <div key={product.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{product.name}</span>
                    <span className={product.stock < 20 ? "text-orange-600 font-medium" : ""}>{product.stock}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Performance Metrics
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Avg Delivery Time</span>
                  <span className="text-sm font-medium">{avgDeliveryTime}</span>
                </div>
                <Progress value={75} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Customer Satisfaction</span>
                  <span className="text-sm font-medium">4.8/5.0</span>
                </div>
                <Progress value={96} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-muted-foreground">On-Time Delivery</span>
                  <span className="text-sm font-medium">94%</span>
                </div>
                <Progress value={94} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Driver Utilization
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {driverUtilization.map((item) => (
                <div key={item.name} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{item.name}</span>
                    <span className="font-medium">{item.value} drivers</span>
                  </div>
                  <Progress value={drivers.length > 0 ? (item.value / drivers.length) * 100 : 0} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Hourly Order Activity</CardTitle>
            <CardDescription>Real-time order volume and revenue tracking</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                orders: {
                  label: "Orders",
                  color: "hsl(var(--primary))",
                },
                revenue: {
                  label: "Revenue",
                  color: "hsl(var(--chart-2))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={hourlyOrders}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="orders"
                    stroke="var(--color-primary)"
                    fill="var(--color-primary)"
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                  <Area
                    yAxisId="right"
                    type="monotone"
                    dataKey="revenue"
                    stroke="var(--color-chart-2)"
                    fill="var(--color-chart-2)"
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Order Status Pipeline</CardTitle>
            <CardDescription>Distribution of orders across delivery stages</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                count: {
                  label: "Orders",
                  color: "hsl(var(--primary))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ordersByStatus}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="status" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="count" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>Latest orders requiring attention</CardDescription>
          </div>
          <Link href="/admin/orders">
            <Button variant="outline" size="sm">
              View All
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                <div className="flex items-center gap-4">
                  <div
                    className={`h-12 w-12 rounded-lg flex items-center justify-center ${
                      order.status === "delivered"
                        ? "bg-green-100 text-green-600"
                        : order.status === "in-transit"
                          ? "bg-orange-100 text-orange-600"
                          : order.status === "assigned"
                            ? "bg-blue-100 text-blue-600"
                            : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {order.status === "delivered" ? (
                      <CheckCircle2 className="h-6 w-6" />
                    ) : order.status === "in-transit" ? (
                      <Truck className="h-6 w-6" />
                    ) : (
                      <Clock className="h-6 w-6" />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold">Order #{order.id}</p>
                    <p className="text-sm text-muted-foreground">{order.customerName}</p>
                    <p className="text-xs text-muted-foreground">{order.deliveryAddress}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-primary">
                    KES{" "}
                    {typeof order.totalAmount === "number" && !isNaN(order.totalAmount)
                      ? order.totalAmount.toFixed(2)
                      : "0.00"}
                  </p>
                  <Badge variant={order.status === "delivered" ? "default" : "secondary"} className="mt-1">
                    {order.status.replace("-", " ")}
                  </Badge>
                  {order.driverName && <p className="text-xs text-muted-foreground mt-1">Driver: {order.driverName}</p>}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
