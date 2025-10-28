"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DriverNav } from "@/components/driver-nav"

export default function DriverLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading) {
      if (!user) {
        router.replace("/login?role=driver")
      } else if (user.role !== "driver") {
        // Redirect to user's correct dashboard
        router.replace(`/${user.role}`)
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

  if (!user || user.role !== "driver") {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <DriverNav />
      <main>{children}</main>
    </div>
  )
}
