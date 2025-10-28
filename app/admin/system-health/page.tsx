"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, Server, Database, Wifi, AlertCircle, CheckCircle2, Clock, Zap } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

export default function SystemHealthPage() {
  const systemMetrics = [
    {
      name: "API Server",
      status: "operational",
      uptime: "99.98%",
      responseTime: "45ms",
      icon: Server,
      color: "text-green-600",
    },
    {
      name: "Database",
      status: "operational",
      uptime: "99.95%",
      responseTime: "12ms",
      icon: Database,
      color: "text-green-600",
    },
    {
      name: "GPS Tracking",
      status: "operational",
      uptime: "99.92%",
      responseTime: "120ms",
      icon: Wifi,
      color: "text-green-600",
    },
    {
      name: "Payment Gateway",
      status: "degraded",
      uptime: "98.50%",
      responseTime: "850ms",
      icon: Zap,
      color: "text-orange-600",
    },
  ]

  const performanceData = [
    { time: "00:00", cpu: 45, memory: 62, requests: 1200 },
    { time: "04:00", cpu: 38, memory: 58, requests: 800 },
    { time: "08:00", cpu: 72, memory: 75, requests: 2400 },
    { time: "12:00", cpu: 85, memory: 82, requests: 3200 },
    { time: "16:00", cpu: 68, memory: 71, requests: 2100 },
    { time: "20:00", cpu: 52, memory: 65, requests: 1600 },
  ]

  const recentEvents = [
    { time: "2 min ago", type: "info", message: "Database backup completed successfully" },
    { time: "15 min ago", type: "warning", message: "High CPU usage detected on server-02" },
    { time: "1 hour ago", type: "success", message: "System update deployed to production" },
    { time: "2 hours ago", type: "info", message: "Scheduled maintenance completed" },
    { time: "3 hours ago", type: "error", message: "Payment gateway timeout resolved" },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "operational":
        return <Badge className="bg-green-100 text-green-700 border-green-200">Operational</Badge>
      case "degraded":
        return <Badge className="bg-orange-100 text-orange-700 border-orange-200">Degraded</Badge>
      case "down":
        return <Badge variant="destructive">Down</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  const getEventIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle2 className="h-4 w-4 text-green-600" />
      case "warning":
        return <AlertCircle className="h-4 w-4 text-orange-600" />
      case "error":
        return <AlertCircle className="h-4 w-4 text-red-600" />
      default:
        return <Activity className="h-4 w-4 text-blue-600" />
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">System Health</h1>
          <p className="text-muted-foreground">Real-time monitoring of system components and performance</p>
        </div>
        <Badge variant="outline" className="text-green-600 border-green-600">
          <div className="h-2 w-2 rounded-full bg-green-600 mr-2 animate-pulse" />
          All Systems Operational
        </Badge>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              System Uptime
            </CardDescription>
            <CardTitle className="text-3xl">99.96%</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-muted-foreground">Last 30 days</div>
            <Progress value={99.96} className="h-2 mt-2" />
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <Zap className="h-4 w-4" />
              Avg Response Time
            </CardDescription>
            <CardTitle className="text-3xl">52ms</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-green-600">Excellent performance</div>
            <Progress value={85} className="h-2 mt-2" />
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <Server className="h-4 w-4" />
              Active Connections
            </CardDescription>
            <CardTitle className="text-3xl">1,247</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-muted-foreground">Current sessions</div>
            <Progress value={62} className="h-2 mt-2" />
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4" />
              Active Alerts
            </CardDescription>
            <CardTitle className="text-3xl">2</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-orange-600">Requires attention</div>
            <Progress value={20} className="h-2 mt-2 [&>div]:bg-orange-500" />
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>System Performance</CardTitle>
            <CardDescription>CPU, Memory, and Request metrics over 24 hours</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                cpu: {
                  label: "CPU %",
                  color: "hsl(var(--chart-1))",
                },
                memory: {
                  label: "Memory %",
                  color: "hsl(var(--chart-2))",
                },
                requests: {
                  label: "Requests",
                  color: "hsl(var(--chart-3))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="cpu" stroke="var(--color-chart-1)" strokeWidth={2} />
                  <Line type="monotone" dataKey="memory" stroke="var(--color-chart-2)" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Component Status</CardTitle>
            <CardDescription>Health status of all system components</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {systemMetrics.map((metric) => {
                const Icon = metric.icon
                return (
                  <div key={metric.name} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`h-10 w-10 rounded-lg bg-muted flex items-center justify-center ${metric.color}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-semibold">{metric.name}</p>
                        <p className="text-sm text-muted-foreground">Uptime: {metric.uptime}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      {getStatusBadge(metric.status)}
                      <p className="text-sm text-muted-foreground mt-1">{metric.responseTime}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent System Events</CardTitle>
          <CardDescription>Latest system activities and alerts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentEvents.map((event, index) => (
              <div key={index} className="flex items-start gap-3 pb-4 border-b last:border-0 last:pb-0">
                <div className="mt-1">{getEventIcon(event.type)}</div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{event.message}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Clock className="h-3 w-3 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">{event.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
