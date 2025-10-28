"use client"

import { useData } from "@/lib/data-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, MessageSquare, TrendingUp, Award } from "lucide-react"

export default function AdminReviewsPage() {
  const { reviews, orders, drivers } = useData()

  const avgProductRating =
    reviews.length > 0 ? (reviews.reduce((sum, r) => sum + r.productRating, 0) / reviews.length).toFixed(1) : "0.0"
  const avgDeliveryRating =
    reviews.length > 0 ? (reviews.reduce((sum, r) => sum + r.deliveryRating, 0) / reviews.length).toFixed(1) : "0.0"
  const avgServiceRating =
    reviews.length > 0 ? (reviews.reduce((sum, r) => sum + r.serviceRating, 0) / reviews.length).toFixed(1) : "0.0"
  const overallRating =
    reviews.length > 0
      ? (
          (Number.parseFloat(avgProductRating) +
            Number.parseFloat(avgDeliveryRating) +
            Number.parseFloat(avgServiceRating)) /
          3
        ).toFixed(1)
      : "0.0"

  const driverRatings = drivers.map((driver) => {
    const driverReviews = reviews.filter((r) => r.driverId === driver.id)
    const avgRating =
      driverReviews.length > 0
        ? (
            driverReviews.reduce((sum, r) => sum + (r.deliveryRating + r.serviceRating) / 2, 0) / driverReviews.length
          ).toFixed(1)
        : "0.0"
    return {
      driver,
      reviewCount: driverReviews.length,
      avgRating,
    }
  })

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Customer Reviews & Feedback</h1>
        <p className="text-muted-foreground">Monitor customer satisfaction and service quality</p>
      </div>

      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <Award className="h-4 w-4" />
              Overall Rating
            </CardDescription>
            <CardTitle className="text-3xl flex items-center gap-2">
              {overallRating}
              <Star className="h-6 w-6 fill-yellow-500 text-yellow-500" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{reviews.length} total reviews</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Product Quality</CardDescription>
            <CardTitle className="text-3xl flex items-center gap-2">
              {avgProductRating}
              <Star className="h-6 w-6 fill-yellow-500 text-yellow-500" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1 text-sm text-green-600">
              <TrendingUp className="h-3 w-3" />
              <span>Excellent</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Delivery Experience</CardDescription>
            <CardTitle className="text-3xl flex items-center gap-2">
              {avgDeliveryRating}
              <Star className="h-6 w-6 fill-yellow-500 text-yellow-500" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1 text-sm text-green-600">
              <TrendingUp className="h-3 w-3" />
              <span>Great</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Overall Service</CardDescription>
            <CardTitle className="text-3xl flex items-center gap-2">
              {avgServiceRating}
              <Star className="h-6 w-6 fill-yellow-500 text-yellow-500" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1 text-sm text-green-600">
              <TrendingUp className="h-3 w-3" />
              <span>Outstanding</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Driver Performance</CardTitle>
            <CardDescription>Average ratings by driver</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {driverRatings.map(({ driver, reviewCount, avgRating }) => (
                <div key={driver.id} className="flex items-center justify-between border-b pb-3 last:border-0">
                  <div>
                    <p className="font-semibold">{driver.name}</p>
                    <p className="text-sm text-muted-foreground">{reviewCount} reviews</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold">{avgRating}</span>
                    <Star className="h-5 w-5 fill-yellow-500 text-yellow-500" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Feedback</CardTitle>
            <CardDescription>Latest customer comments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reviews
                .filter((r) => r.comment)
                .slice(0, 5)
                .map((review) => {
                  const order = orders.find((o) => o.id === review.orderId)
                  return (
                    <div key={review.id} className="border-b pb-3 last:border-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold text-sm">{review.customerName}</p>
                          <p className="text-xs text-muted-foreground">Order #{review.orderId}</p>
                        </div>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-3 w-3 ${star <= review.serviceRating ? "fill-yellow-500 text-yellow-500" : "text-gray-300"}`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground italic">{review.comment}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  )
                })}
              {reviews.filter((r) => r.comment).length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <MessageSquare className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>No feedback comments yet</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Reviews</CardTitle>
          <CardDescription>Complete review history</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reviews.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Star className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p>No reviews yet</p>
              </div>
            ) : (
              reviews.map((review) => {
                const order = orders.find((o) => o.id === review.orderId)
                return (
                  <div key={review.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-semibold">{review.customerName}</p>
                        <p className="text-sm text-muted-foreground">Order #{review.orderId}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(review.createdAt).toLocaleDateString()} at{" "}
                          {new Date(review.createdAt).toLocaleTimeString()}
                        </p>
                      </div>
                      <Badge variant="secondary">
                        {((review.productRating + review.deliveryRating + review.serviceRating) / 3).toFixed(1)} ★
                      </Badge>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-3">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Product Quality</p>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-4 w-4 ${star <= review.productRating ? "fill-yellow-500 text-yellow-500" : "text-gray-300"}`}
                            />
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Delivery</p>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-4 w-4 ${star <= review.deliveryRating ? "fill-yellow-500 text-yellow-500" : "text-gray-300"}`}
                            />
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Service</p>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-4 w-4 ${star <= review.serviceRating ? "fill-yellow-500 text-yellow-500" : "text-gray-300"}`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {review.comment && (
                      <div className="bg-muted p-3 rounded-lg">
                        <p className="text-sm italic">{review.comment}</p>
                      </div>
                    )}
                  </div>
                )
              })
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
