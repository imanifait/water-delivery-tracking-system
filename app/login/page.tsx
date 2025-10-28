"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Droplet, Mail, User, Phone, MapPin } from "lucide-react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showRegistration, setShowRegistration] = useState(false)
  const { login, register, user } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()
  const role = searchParams.get("role")

  useEffect(() => {
    if (user) {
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
  }, [user, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    if (showRegistration) {
      if (!name || !phone || !address) {
        setError("Please fill in all fields")
        setIsLoading(false)
        return
      }

      const success = await register({ email, name, phone, address })

      if (success) {
        // Will auto-redirect via useEffect
      } else {
        setError("Registration failed. Email may already be in use.")
        setIsLoading(false)
      }
    } else {
      const success = await login(email)

      if (!success) {
        setShowRegistration(true)
        setIsLoading(false)
      }
    }
  }

  const getRoleTitle = () => {
    switch (role) {
      case "customer":
        return showRegistration ? "Create Customer Account" : "Customer Login"
      case "driver":
        return "Driver Login"
      case "admin":
        return "Admin Login"
      default:
        return showRegistration ? "Create Account" : "Login"
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-secondary p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Droplet className="h-12 w-12 text-primary" />
          </div>
          <CardTitle className="text-2xl">{getRoleTitle()}</CardTitle>
          <CardDescription>
            {showRegistration
              ? "Complete your details to create an account"
              : "Enter your email to access your account"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className="pl-10"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={showRegistration}
                />
              </div>
            </div>

            {showRegistration && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="John Kamau"
                      className="pl-10"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+254 712 345 678"
                      className="pl-10"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Delivery Address</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="address"
                      type="text"
                      placeholder="123 Milimani Road, Nakuru"
                      className="pl-10"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </>
            )}

            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Processing..." : showRegistration ? "Create Account" : "Sign In"}
            </Button>

            {showRegistration && (
              <Button
                type="button"
                variant="outline"
                className="w-full bg-transparent"
                onClick={() => {
                  setShowRegistration(false)
                  setName("")
                  setPhone("")
                  setAddress("")
                  setError("")
                }}
              >
                Back to Login
              </Button>
            )}
          </form>

          <div className="mt-6 p-4 bg-muted rounded-lg">
            <p className="text-sm font-medium mb-3 text-center">Demo Accounts</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Customer:</span>
                <code className="bg-background px-2 py-1 rounded text-xs">john.kamau@example.com</code>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Driver:</span>
                <code className="bg-background px-2 py-1 rounded text-xs">mike.omondi@example.com</code>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Admin:</span>
                <code className="bg-background px-2 py-1 rounded text-xs">admin@waterdelivery.co.ke</code>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            <a href="/" className="hover:text-primary">
              Back to home
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
