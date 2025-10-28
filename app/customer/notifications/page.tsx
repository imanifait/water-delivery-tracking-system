"use client"

import { useAuth } from "@/lib/auth-context"
import { useData } from "@/lib/data-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Bell, CheckCheck, Package, Truck, AlertCircle, CheckCircle } from "lucide-react"
import { useRouter } from "next/navigation"

export default function NotificationsPage() {
  const { user } = useAuth()
  const { getNotificationsByUser, markNotificationRead } = useData()
  const router = useRouter()

  if (!user) {
    router.push("/login")
    return null
  }

  const notifications = getNotificationsByUser(user.id)
  const unreadCount = notifications.filter((n) => !n.read).length

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "order_confirmed":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case "driver_assigned":
        return <Truck className="h-5 w-5 text-blue-500" />
      case "out_for_delivery":
        return <Package className="h-5 w-5 text-orange-500" />
      case "delivered":
        return <CheckCheck className="h-5 w-5 text-green-600" />
      case "delayed":
        return <AlertCircle className="h-5 w-5 text-red-500" />
      default:
        return <Bell className="h-5 w-5" />
    }
  }

  const handleMarkAsRead = (notificationId: string) => {
    markNotificationRead(notificationId)
  }

  const handleMarkAllAsRead = () => {
    notifications.filter((n) => !n.read).forEach((n) => markNotificationRead(n.id))
  }

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Notifications</h1>
          <p className="text-muted-foreground">
            {unreadCount > 0
              ? `You have ${unreadCount} unread notification${unreadCount > 1 ? "s" : ""}`
              : "All caught up!"}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button onClick={handleMarkAllAsRead} variant="outline">
            Mark All as Read
          </Button>
        )}
      </div>

      <div className="space-y-4">
        {notifications.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Bell className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No notifications yet</p>
            </CardContent>
          </Card>
        ) : (
          notifications.map((notification) => (
            <Card
              key={notification.id}
              className={`cursor-pointer transition-colors ${!notification.read ? "bg-primary/5 border-primary/20" : ""}`}
              onClick={() => {
                if (!notification.read) {
                  handleMarkAsRead(notification.id)
                }
                if (notification.orderId) {
                  router.push(`/customer/track/${notification.orderId}`)
                }
              }}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    {getNotificationIcon(notification.type)}
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-lg">{notification.title}</CardTitle>
                        {!notification.read && <Badge variant="default">New</Badge>}
                      </div>
                      <CardDescription className="mt-1">{notification.message}</CardDescription>
                      <p className="text-xs text-muted-foreground mt-2">
                        {new Date(notification.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
