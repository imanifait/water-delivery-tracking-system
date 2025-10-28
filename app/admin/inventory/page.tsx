"use client"

import { useData } from "@/lib/data-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, AlertTriangle, TrendingUp, TrendingDown, Droplet } from "lucide-react"
import { Bar, BarChart, Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function InventoryPage() {
  const { products, orders } = useData()

  const totalStock = products.reduce((sum, p) => sum + p.stock, 0)
  const lowStockProducts = products.filter((p) => p.stock < 20)
  const totalValue = products.reduce((sum, p) => sum + p.price * p.stock, 0)

  const stockMovement = [
    { day: "Mon", inbound: 45, outbound: 32 },
    { day: "Tue", inbound: 38, outbound: 41 },
    { day: "Wed", inbound: 52, outbound: 38 },
    { day: "Thu", inbound: 41, outbound: 45 },
    { day: "Fri", inbound: 48, outbound: 52 },
    { day: "Sat", inbound: 55, outbound: 58 },
    { day: "Sun", inbound: 42, outbound: 48 },
  ]

  const productSales = products.map((product) => {
    const soldCount = orders
      .filter((o) => o.status === "delivered")
      .reduce((sum, o) => {
        const item = o.items?.find((i) => i.productId === product.id)
        return sum + (item?.quantity || 0)
      }, 0)
    return {
      name: product.name,
      sold: soldCount,
      stock: product.stock,
    }
  })

  const turnoverRate = [
    { product: "5 Gallon", rate: 85 },
    { product: "3 Gallon", rate: 72 },
    { product: "1 Gallon", rate: 68 },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Inventory Management</h1>
        <p className="text-muted-foreground">Monitor and manage water bottle stock levels</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <Card className="border-l-4 border-l-primary">
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <Package className="h-4 w-4" />
              Total Stock
            </CardDescription>
            <CardTitle className="text-3xl">{totalStock}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-muted-foreground">Units available</div>
            <div className="flex items-center gap-1 text-sm text-green-600 mt-1">
              <TrendingUp className="h-3 w-3" />
              <span>+8% from last week</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              Low Stock Alerts
            </CardDescription>
            <CardTitle className="text-3xl">{lowStockProducts.length}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-orange-600">Products need restocking</div>
            <Button variant="outline" size="sm" className="mt-2 bg-transparent">
              View Details
            </Button>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <Droplet className="h-4 w-4" />
              Inventory Value
            </CardDescription>
            <CardTitle className="text-3xl">
              KES {isNaN(totalValue) || !isFinite(totalValue) ? "0" : totalValue.toFixed(0)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-muted-foreground">Total stock value</div>
            <div className="flex items-center gap-1 text-sm text-green-600 mt-1">
              <TrendingUp className="h-3 w-3" />
              <span>Healthy inventory</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Stock Movement</CardTitle>
            <CardDescription>Weekly inbound and outbound inventory flow</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                inbound: {
                  label: "Inbound",
                  color: "hsl(var(--chart-1))",
                },
                outbound: {
                  label: "Outbound",
                  color: "hsl(var(--chart-2))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={stockMovement}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="inbound" stroke="var(--color-chart-1)" strokeWidth={2} />
                  <Line type="monotone" dataKey="outbound" stroke="var(--color-chart-2)" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Product Sales vs Stock</CardTitle>
            <CardDescription>Comparison of sold units and current stock</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                sold: {
                  label: "Sold",
                  color: "hsl(var(--primary))",
                },
                stock: {
                  label: "Stock",
                  color: "hsl(var(--chart-3))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={productSales}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="sold" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="stock" fill="var(--color-chart-3)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Product Inventory</CardTitle>
            <CardDescription>Current stock levels for all products</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {products.map((product) => {
                const stockPercentage = (product.stock / 100) * 100
                const isLowStock = product.stock < 20
                return (
                  <div key={product.id} className="space-y-3">
                    <div className="flex items-center gap-4">
                      <div className="relative h-16 w-16 rounded-lg overflow-hidden bg-muted">
                        <Image
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <p className="font-semibold">{product.name}</p>
                            <p className="text-sm text-muted-foreground">
                              KES {isNaN(product.price) ? "0.00" : product.price.toFixed(2)} per unit
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold">{product.stock}</p>
                            {isLowStock && (
                              <Badge variant="destructive" className="mt-1">
                                Low Stock
                              </Badge>
                            )}
                          </div>
                        </div>
                        <Progress
                          value={stockPercentage}
                          className={`h-2 ${isLowStock ? "[&>div]:bg-orange-500" : ""}`}
                        />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Inventory Turnover Rate</CardTitle>
            <CardDescription>Product movement efficiency metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {turnoverRate.map((item) => (
                <div key={item.product} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{item.product}</span>
                    <span className="text-sm text-muted-foreground">{item.rate}% turnover</span>
                  </div>
                  <Progress value={item.rate} className="h-3" />
                  <div className="flex items-center gap-2 text-sm">
                    {item.rate > 75 ? (
                      <>
                        <TrendingUp className="h-4 w-4 text-green-600" />
                        <span className="text-green-600">Excellent turnover</span>
                      </>
                    ) : (
                      <>
                        <TrendingDown className="h-4 w-4 text-orange-600" />
                        <span className="text-orange-600">Needs attention</span>
                      </>
                    )}
                  </div>
                </div>
              ))}

              <div className="pt-4 border-t">
                <h4 className="font-semibold mb-3">Restock Recommendations</h4>
                <div className="space-y-2">
                  {lowStockProducts.map((product) => (
                    <div key={product.id} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-orange-600" />
                        <span className="text-sm font-medium">{product.name}</span>
                      </div>
                      <Button size="sm" variant="outline">
                        Order Stock
                      </Button>
                    </div>
                  ))}
                  {lowStockProducts.length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-4">All products are well-stocked</p>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
