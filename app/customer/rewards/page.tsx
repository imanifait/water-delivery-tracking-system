"use client"

import { useAuth } from "@/lib/auth-context"
import { useData } from "@/lib/data-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Award, Gift, TrendingUp, Star } from "lucide-react"

export default function RewardsPage() {
  const { user } = useAuth()
  const { getUserLoyaltyInfo } = useData()
  const loyaltyInfo = getUserLoyaltyInfo(user?.id || "")

  const tiers = [
    { name: "Bronze", min: 0, max: 1999, discount: 0, color: "from-amber-700 to-amber-500" },
    { name: "Silver", min: 2000, max: 4999, discount: 5, color: "from-gray-400 to-gray-300" },
    { name: "Gold", min: 5000, max: 9999, discount: 10, color: "from-yellow-500 to-yellow-400" },
    { name: "Platinum", min: 10000, max: 999999, discount: 15, color: "from-purple-500 to-pink-500" },
  ]

  const currentTier = tiers.find((t) => t.name.toLowerCase() === loyaltyInfo.tier)
  const nextTier = tiers.find((t) => t.min > loyaltyInfo.points)
  const progressToNext = nextTier
    ? ((loyaltyInfo.points - (currentTier?.min || 0)) / (nextTier.min - (currentTier?.min || 0))) * 100
    : 100

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Loyalty Rewards</h1>
        <p className="text-muted-foreground">Earn points with every order and unlock exclusive benefits</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card className="relative overflow-hidden">
          <div className={`absolute inset-0 bg-gradient-to-br ${currentTier?.color} opacity-10`} />
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Your Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold">{loyaltyInfo.points}</p>
                <p className="text-sm text-muted-foreground">Loyalty Points</p>
              </div>
              <Badge className={`bg-gradient-to-r ${currentTier?.color} text-white text-lg px-4 py-2`}>
                {loyaltyInfo.tier.toUpperCase()}
              </Badge>
            </div>
            {nextTier && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress to {nextTier.name}</span>
                  <span className="font-semibold">
                    {loyaltyInfo.points} / {nextTier.min}
                  </span>
                </div>
                <Progress value={progressToNext} className="h-2" />
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gift className="h-5 w-5" />
              Your Benefits
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
              <Star className="h-5 w-5 text-primary" />
              <div>
                <p className="font-semibold">{loyaltyInfo.discount}% Discount</p>
                <p className="text-sm text-muted-foreground">On all orders</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
              <TrendingUp className="h-5 w-5 text-primary" />
              <div>
                <p className="font-semibold">Earn 1 point per KES 100</p>
                <p className="text-sm text-muted-foreground">On every purchase</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Loyalty Tiers</CardTitle>
          <CardDescription>Unlock better rewards as you earn more points</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`p-4 rounded-lg border-2 ${tier.name.toLowerCase() === loyaltyInfo.tier ? "border-primary bg-primary/5" : "border-border"}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-full bg-gradient-to-br ${tier.color} flex items-center justify-center`}
                    >
                      <Award className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{tier.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {tier.min.toLocaleString()} - {tier.max.toLocaleString()} points
                      </p>
                    </div>
                  </div>
                  {tier.name.toLowerCase() === loyaltyInfo.tier && <Badge variant="default">Current Tier</Badge>}
                </div>
                <div className="ml-15 space-y-1">
                  <p className="text-sm">
                    <span className="font-semibold">{tier.discount}% discount</span> on all orders
                  </p>
                  <p className="text-sm text-muted-foreground">Earn points with every purchase</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
