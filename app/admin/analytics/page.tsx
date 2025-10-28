"use client"

import { useData } from "@/lib/data-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, DollarSign, Package, Clock } from "lucide-react"
import { Bar, BarChart, Pie, PieChart, Cell, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

export default function AdminAnalyticsPage() {
  const { orders, drivers } = useData()

  const totalRevenue = orders.filter((o) => o.status === "delivered").reduce((sum, o) => sum + o.totalAmount, 0)
  const totalOrders = orders.length
  const completedOrders = orders.filter((o) => o.status === "delivered").length
  const pendingOrders = orders.filter((o) => o.status === "pending" || o.status === "confirmed").length
  const activeDrivers = drivers.filter((d) => d.status === "available" || d.status === "busy").length

  const completionRate = totalOrders > 0 ? ((completedOrders / totalOrders) * 100).toFixed(1) : "0"
  const avgOrderValue = completedOrders > 0 ? (totalRevenue / completedOrders).toFixed(2) : "0"

  const ordersByDay = [
    { day: "Mon", orders: 12, revenue: 215 },
    { day: "Tue", orders: 15, revenue: 268 },
    { day: "Wed", orders: 18, revenue: 322 },
    { day: "Thu", orders: 14, revenue: 251 },
    { day: "Fri", orders: 22, revenue: 394 },
    { day: "Sat", orders: 28, revenue: 501 },
    { day: "Sun", orders: 25, revenue: 447 },
  ]

  const productDistribution = [
    { name: "5 Gallon", value: 45, color: "#0ea5e9" },
    { name: "3 Gallon", value: 30, color: "#06b6d4" },
    { name: "1 Gallon", value: 25, color: "#67e8f9" },
  ]

  const orderStatusData = [
    { status: "Pending", count: orders.filter((o) => o.status === "pending").length },
    { status: "Confirmed", count: orders.filter((o) => o.status === "confirmed").length },
    { status: "Assigned", count: orders.filter((o) => o.status === "assigned").length },
    { status: "In Transit", count: orders.filter((o) => o.status === "in-transit").length },
    { status: "Delivered", count: completedOrders },
  ]

  const driverPerformance = drivers.map((driver) => {
    const driverOrders = orders.filter((o) => o.driverId === driver.id)
    const completed = driverOrders.filter((o) => o.status === "delivered").length
    return {
      name: driver.name.split(" ")[0],
      completed,
      active: driverOrders.filter((o) => o.status === "in-transit").length,
    }
  })

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Analytics & Reports</h1>
        <p className="text-muted-foreground">Comprehensive insights into your delivery operations</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Total Revenue
            </CardDescription>
            <CardTitle className="text-3xl">KES {totalRevenue.toFixed(0)}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1 text-sm text-green-600">
              <TrendingUp className="h-4 w-4" />
              <span>+12.5% from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <Package className="h-4 w-4" />
              Completion Rate
            </CardDescription>
            <CardTitle className="text-3xl">{completionRate}%</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-muted-foreground">
              {completedOrders} of {totalOrders} orders
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Avg Order Value
            </CardDescription>
            <CardTitle className="text-3xl">KES {avgOrderValue}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1 text-sm text-green-600">
              <TrendingUp className="h-4 w-4" />
              <span>+8.2% increase</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Pending Orders
            </CardDescription>
            <CardTitle className="text-3xl">{pendingOrders}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-muted-foreground">Require attention</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Daily Orders & Revenue</CardTitle>
            <CardDescription>Order volume and revenue trends over the week</CardDescription>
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
                  color: "hsl(var(--accent))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ordersByDay}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Legend />
                  <Bar
                    yAxisId="left"
                    dataKey="orders"
                    fill="var(--color-primary)"
                    radius={[8, 8, 0, 0]}
                    name="Orders"
                  />
                  <Bar
                    yAxisId="right"
                    dataKey="revenue"
                    fill="var(--color-accent)"
                    radius={[8, 8, 0, 0]}
                    name="Revenue ($)"
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Product Distribution</CardTitle>
            <CardDescription>Sales breakdown by product size</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                value: {
                  label: "Percentage",
                  color: "hsl(var(--primary))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={productDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {productDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Order Status Distribution</CardTitle>
            <CardDescription>Current status of all orders</CardDescription>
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
                <BarChart data={orderStatusData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="status" type="category" width={100} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="count" fill="var(--color-primary)" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Driver Performance</CardTitle>
            <CardDescription>Completed and active deliveries by driver</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                completed: {
                  label: "Completed",
                  color: "hsl(var(--chart-1))",
                },
                active: {
                  label: "Active",
                  color: "hsl(var(--chart-2))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={driverPerformance}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Legend />
                  <Bar dataKey="completed" fill="var(--color-chart-1)" radius={[8, 8, 0, 0]} name="Completed" />
                  <Bar dataKey="active" fill="var(--color-chart-2)" radius={[8, 8, 0, 0]} name="Active" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
