"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useData } from "@/lib/data-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Package, Clock, CheckCircle2, Truck, XCircle, MapPin, Eye, Star, MessageSquare } from "lucide-react"
import Link from "next/link"

const statusConfig = {
  pending: { label: "Pending", icon: Clock, color: "bg-yellow-500" },
  confirmed: { label: "Confirmed", icon: CheckCircle2, color: "bg-blue-500" },
  assigned: { label: "Assigned", icon: Truck, color: "bg-purple-500" },
  "in-transit": { label: "In Transit", icon: Truck, color: "bg-orange-500" },
  delivered: { label: "Delivered", icon: CheckCircle2, color: "bg-green-500" },
  cancelled: { label: "Cancelled", icon: XCircle, color: "bg-red-500" },
}

export default function CustomerOrdersPage() {
  const { user } = useAuth()
  const { getOrdersByCustomer, addReview, getReviewsByOrder } = useData()
  const orders = getOrdersByCustomer(user!.id)
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<any>(null)
  const [productRating, setProductRating] = useState(0)
  const [deliveryRating, setDeliveryRating] = useState(0)
  const [serviceRating, setServiceRating] = useState(0)
  const [comment, setComment] = useState("")

  const handleSubmitReview = () => {
    if (!selectedOrder || productRating === 0 || deliveryRating === 0 || serviceRating === 0) return

    addReview({
      orderId: selectedOrder.id,
      customerId: user!.id,
      customerName: user!.name,
      driverId: selectedOrder.driverId,
      productRating,
      deliveryRating,
      serviceRating,
      comment: comment || undefined,
    })

    setReviewDialogOpen(false)
    setSelectedOrder(null)
    setProductRating(0)
    setDeliveryRating(0)
    setServiceRating(0)
    setComment("")
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">My Orders</h1>
        <p className="text-muted-foreground">Track your water delivery orders</p>
      </div>

      {orders.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Package className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No orders yet</h3>
            <p className="text-muted-foreground">Place your first order to get started</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const StatusIcon = statusConfig[order.status].icon
            const subtotal = order.subtotal ?? order.totalAmount * 0.85
            const deliveryFee = order.deliveryFee ?? order.totalAmount * 0.15
            const totalAmount = order.totalAmount ?? subtotal + deliveryFee
            const existingReview = getReviewsByOrder(order.id)

            return (
              <Card key={order.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        Order #{order.id}
                        <Badge variant="secondary" className="gap-1">
                          <StatusIcon className="h-3 w-3" />
                          {statusConfig[order.status].label}
                        </Badge>
                      </CardTitle>
                      <CardDescription>
                        Placed on {new Date(order.createdAt).toLocaleDateString()} at{" "}
                        {new Date(order.createdAt).toLocaleTimeString()}
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">Subtotal: KES {subtotal.toFixed(2)}</div>
                      <div className="text-sm text-muted-foreground">Delivery: KES {deliveryFee.toFixed(2)}</div>
                      {order.promoDiscount && order.promoDiscount > 0 && (
                        <div className="text-sm text-green-600">Promo: -KES {order.promoDiscount.toFixed(2)}</div>
                      )}
                      {order.loyaltyDiscount && order.loyaltyDiscount > 0 && (
                        <div className="text-sm text-green-600">Loyalty: -KES {order.loyaltyDiscount.toFixed(2)}</div>
                      )}
                      <div className="text-2xl font-bold text-primary">KES {totalAmount.toFixed(2)}</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Package className="h-4 w-4" />
                        Products
                      </h4>
                      <div className="space-y-1">
                        {order.products.map((product, idx) => (
                          <div key={idx} className="text-sm flex justify-between">
                            <span className="text-muted-foreground">
                              {product.productName} x {product.quantity}
                            </span>
                            <span className="font-medium">KES {(product.price * product.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        Delivery Details
                      </h4>
                      <div className="text-sm space-y-1">
                        <p className="text-muted-foreground">{order.customerAddress}</p>
                        <p className="text-muted-foreground">{order.customerPhone}</p>
                        {order.scheduledDate && (
                          <p className="text-muted-foreground">
                            Scheduled: {new Date(order.scheduledDate).toLocaleDateString()} ({order.timeSlot})
                          </p>
                        )}
                        {order.driverName && (
                          <p className="text-muted-foreground">
                            Driver: <span className="font-medium text-foreground">{order.driverName}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {order.notes && (
                    <div className="border-t pt-4">
                      <h4 className="font-semibold mb-1 text-sm">Delivery Notes</h4>
                      <p className="text-sm text-muted-foreground">{order.notes}</p>
                    </div>
                  )}

                  {existingReview && (
                    <div className="border-t pt-4">
                      <h4 className="font-semibold mb-2 text-sm flex items-center gap-2">
                        <MessageSquare className="h-4 w-4" />
                        Your Review
                      </h4>
                      <div className="space-y-2 bg-muted p-3 rounded-lg">
                        <div className="flex gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                            <span>Product: {existingReview.productRating}/5</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                            <span>Delivery: {existingReview.deliveryRating}/5</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                            <span>Service: {existingReview.serviceRating}/5</span>
                          </div>
                        </div>
                        {existingReview.comment && (
                          <p className="text-sm text-muted-foreground italic">{existingReview.comment}</p>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="border-t pt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`h-2 w-2 rounded-full ${statusConfig[order.status].color}`} />
                      <span className="text-sm font-medium">
                        {order.status === "delivered"
                          ? `Delivered on ${new Date(order.deliveredAt!).toLocaleDateString()}`
                          : order.status === "in-transit"
                            ? "Your order is on the way!"
                            : order.status === "assigned"
                              ? "Driver assigned, preparing for delivery"
                              : order.status === "confirmed"
                                ? "Order confirmed, waiting for driver assignment"
                                : "Order received, awaiting confirmation"}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      {order.status !== "cancelled" && (
                        <Link href={`/customer/track/${order.id}`}>
                          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                            <Eye className="h-4 w-4" />
                            Track
                          </Button>
                        </Link>
                      )}
                      {order.status === "delivered" && !existingReview && (
                        <Dialog
                          open={reviewDialogOpen && selectedOrder?.id === order.id}
                          onOpenChange={(open) => {
                            setReviewDialogOpen(open)
                            if (open) setSelectedOrder(order)
                            else {
                              setSelectedOrder(null)
                              setProductRating(0)
                              setDeliveryRating(0)
                              setServiceRating(0)
                              setComment("")
                            }
                          }}
                        >
                          <DialogTrigger asChild>
                            <Button variant="default" size="sm" className="gap-2">
                              <Star className="h-4 w-4" />
                              Review
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Rate Your Experience</DialogTitle>
                              <DialogDescription>
                                Help us improve by sharing your feedback on order #{order.id}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                              <div className="space-y-2">
                                <Label>Product Quality</Label>
                                <div className="flex gap-2">
                                  {[1, 2, 3, 4, 5].map((rating) => (
                                    <button
                                      key={rating}
                                      onClick={() => setProductRating(rating)}
                                      className="focus:outline-none"
                                    >
                                      <Star
                                        className={`h-8 w-8 ${rating <= productRating ? "fill-yellow-500 text-yellow-500" : "text-gray-300"}`}
                                      />
                                    </button>
                                  ))}
                                </div>
                              </div>

                              <div className="space-y-2">
                                <Label>Delivery Experience</Label>
                                <div className="flex gap-2">
                                  {[1, 2, 3, 4, 5].map((rating) => (
                                    <button
                                      key={rating}
                                      onClick={() => setDeliveryRating(rating)}
                                      className="focus:outline-none"
                                    >
                                      <Star
                                        className={`h-8 w-8 ${rating <= deliveryRating ? "fill-yellow-500 text-yellow-500" : "text-gray-300"}`}
                                      />
                                    </button>
                                  ))}
                                </div>
                              </div>

                              <div className="space-y-2">
                                <Label>Overall Service</Label>
                                <div className="flex gap-2">
                                  {[1, 2, 3, 4, 5].map((rating) => (
                                    <button
                                      key={rating}
                                      onClick={() => setServiceRating(rating)}
                                      className="focus:outline-none"
                                    >
                                      <Star
                                        className={`h-8 w-8 ${rating <= serviceRating ? "fill-yellow-500 text-yellow-500" : "text-gray-300"}`}
                                      />
                                    </button>
                                  ))}
                                </div>
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor="comment">Additional Comments (Optional)</Label>
                                <Textarea
                                  id="comment"
                                  placeholder="Share your experience..."
                                  value={comment}
                                  onChange={(e) => setComment(e.target.value)}
                                  rows={3}
                                />
                              </div>

                              <Button
                                className="w-full"
                                onClick={handleSubmitReview}
                                disabled={productRating === 0 || deliveryRating === 0 || serviceRating === 0}
                              >
                                Submit Review
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
