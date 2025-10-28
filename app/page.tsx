"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Droplet, Truck, BarChart3 } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && user) {
      switch (user.role) {
        case "customer":
          router.push("/customer")
          break
        case "driver":
          router.push("/driver")
          break
        case "admin":
          router.push("/admin")
          break
      }
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <Droplet className="h-16 w-16 text-primary" />
          </div>
          <h1 className="text-5xl font-bold mb-4 text-balance">AquaTrack</h1>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            Professional water delivery tracking and management system for customers, drivers, and administrators
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <Droplet className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Customer Portal</CardTitle>
              <CardDescription>Place orders and track your water deliveries in real-time</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/login?role=customer">
                <Button className="w-full">Customer Login</Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <Truck className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Driver Dashboard</CardTitle>
              <CardDescription>View assigned deliveries and update delivery status</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/login?role=driver">
                <Button className="w-full">Driver Login</Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <BarChart3 className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Admin Dashboard</CardTitle>
              <CardDescription>Manage orders, drivers, inventory, and view analytics</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/login?role=admin">
                <Button className="w-full">Admin Login</Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <Card className="max-w-2xl mx-auto bg-muted">
          <CardHeader>
            <CardTitle>Demo Credentials</CardTitle>
            <CardDescription>Use these credentials to explore the system</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 font-mono text-sm">
            <div>
              <strong>Customer:</strong> customer@example.com / password
            </div>
            <div>
              <strong>Driver:</strong> driver@example.com / password
            </div>
            <div>
              <strong>Admin:</strong> admin@example.com / password
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
