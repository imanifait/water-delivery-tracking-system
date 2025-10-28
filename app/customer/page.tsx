"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useData } from "@/lib/data-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Plus,
  Minus,
  ShoppingCart,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Award,
  Package,
  Calendar,
  Tag,
} from "lucide-react"
import Image from "next/image"

export default function CustomerDashboard() {
  const { user } = useAuth()
  const { products, addOrder, validatePromoCode, getUserLoyaltyInfo } = useData()
  const [cart, setCart] = useState<{ [key: string]: number }>({})
  const [bulkType, setBulkType] = useState<{ [key: string]: "single" | "dozen" | "box" | "wholesale" }>({})
  const [address, setAddress] = useState(user?.address || "")
  const [phone, setPhone] = useState(user?.phone || "")
  const [notes, setNotes] = useState("")
  const [showSuccess, setShowSuccess] = useState(false)
  const [selectedBrand, setSelectedBrand] = useState<string>("all")
  const [scheduledDate, setScheduledDate] = useState("")
  const [timeSlot, setTimeSlot] = useState<"morning" | "afternoon" | "evening">("morning")
  const [isRecurring, setIsRecurring] = useState(false)
  const [recurringFrequency, setRecurringFrequency] = useState<"weekly" | "biweekly" | "monthly">("weekly")
  const [promoCode, setPromoCode] = useState("")
  const [promoDiscount, setPromoDiscount] = useState(0)
  const [promoMessage, setPromoMessage] = useState("")
  const [useLoyaltyPoints, setUseLoyaltyPoints] = useState(false)

  const brands = ["all", ...Array.from(new Set(products.map((p) => p.brand)))]
  const featuredProducts = products.filter((p) => p.featured)
  const loyaltyInfo = getUserLoyaltyInfo(user?.id || "")

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) => {
      const newQuantity = (prev[productId] || 0) + delta
      if (newQuantity <= 0) {
        const { [productId]: _, ...rest } = prev
        return rest
      }
      return { ...prev, [productId]: newQuantity }
    })
  }

  const getProductPrice = (product: any, quantity: number) => {
    const bulk = bulkType[product.id] || "single"
    if (bulk === "dozen" && product.bulkPricing) {
      return product.bulkPricing.dozen * quantity
    }
    if (bulk === "box" && product.bulkPricing) {
      return product.bulkPricing.box * quantity
    }
    if (bulk === "wholesale" && product.bulkPricing && quantity >= 50) {
      return product.bulkPricing.wholesale * quantity
    }
    // Apply discount if available
    if (product.discount) {
      return product.price * quantity * (1 - product.discount.percentage / 100)
    }
    return product.price * quantity
  }

  const getTotalItems = () => {
    return Object.values(cart).reduce((sum, qty) => sum + qty, 0)
  }

  const getSubtotal = () => {
    return Object.entries(cart).reduce((sum, [productId, qty]) => {
      const product = products.find((p) => p.id === productId)
      if (!product) return sum
      return sum + getProductPrice(product, qty)
    }, 0)
  }

  const getDeliveryFee = () => {
    const subtotal = getSubtotal()
    if (subtotal === 0) return 0
    if (subtotal < 3000) return 150
    if (subtotal < 5000) return 200
    return 250
  }

  const getLoyaltyDiscount = () => {
    if (!useLoyaltyPoints) return 0
    const subtotal = getSubtotal()
    return (subtotal * loyaltyInfo.discount) / 100
  }

  const getTotalAmount = () => {
    return getSubtotal() + getDeliveryFee() - promoDiscount - getLoyaltyDiscount()
  }

  const handleApplyPromo = () => {
    const result = validatePromoCode(promoCode, getSubtotal())
    if (result.valid) {
      setPromoDiscount(result.discount)
      setPromoMessage(result.message)
    } else {
      setPromoDiscount(0)
      setPromoMessage(result.message)
    }
  }

  const handlePlaceOrder = () => {
    if (getTotalItems() === 0) return
    if (!address || !phone) return

    const orderProducts = Object.entries(cart).map(([productId, quantity]) => {
      const product = products.find((p) => p.id === productId)!
      return {
        productId,
        productName: product.name,
        quantity,
        price: getProductPrice(product, quantity) / quantity,
      }
    })

    addOrder({
      customerId: user!.id,
      customerName: user!.name,
      customerAddress: address,
      customerPhone: phone,
      products: orderProducts,
      subtotal: getSubtotal(),
      deliveryFee: getDeliveryFee(),
      promoCode: promoDiscount > 0 ? promoCode : undefined,
      promoDiscount: promoDiscount > 0 ? promoDiscount : undefined,
      loyaltyDiscount: getLoyaltyDiscount() > 0 ? getLoyaltyDiscount() : undefined,
      totalAmount: getTotalAmount(),
      status: "pending",
      scheduledDate: scheduledDate || undefined,
      timeSlot: scheduledDate ? timeSlot : undefined,
      isRecurring: isRecurring || undefined,
      recurringFrequency: isRecurring ? recurringFrequency : undefined,
      notes,
    })

    setCart({})
    setBulkType({})
    setNotes("")
    setScheduledDate("")
    setPromoCode("")
    setPromoDiscount(0)
    setPromoMessage("")
    setUseLoyaltyPoints(false)
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 5000)
  }

  const filteredProducts = selectedBrand === "all" ? products : products.filter((p) => p.brand === selectedBrand)

  const brandColors = {
    AquaPure: "from-blue-500 to-cyan-500",
    CrystalSpring: "from-emerald-500 to-teal-500",
    PureLife: "from-purple-500 to-pink-500",
    EcoWater: "from-amber-500 to-orange-500",
  }

  const brandBadgeColors = {
    AquaPure: "bg-blue-500 text-white",
    CrystalSpring: "bg-emerald-500 text-white",
    PureLife: "bg-purple-500 text-white",
    EcoWater: "bg-amber-500 text-white",
  }

  const minDate = new Date().toISOString().split("T")[0]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 bg-gradient-to-r from-primary/10 via-primary/5 to-background rounded-lg p-6 border border-primary/20">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-primary/10 rounded-full">
            <Sparkles className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-2">Welcome to Premium Water Delivery!</h2>
            <p className="text-muted-foreground mb-4">
              Choose from our selection of premium brands. Enjoy bulk discounts, wholesale prices, and special offers!
            </p>
            <div className="flex flex-wrap gap-3">
              <Badge variant="secondary" className="gap-1">
                <Award className="h-3 w-3" />
                {loyaltyInfo.tier.toUpperCase()} Member - {loyaltyInfo.points} Points
              </Badge>
              <Badge variant="secondary" className="gap-1">
                <Package className="h-3 w-3" />
                Bulk Discounts Available
              </Badge>
              <Badge variant="secondary" className="gap-1">
                <TrendingUp className="h-3 w-3" />
                Wholesale Pricing
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Place Your Order</h1>
        <p className="text-muted-foreground">Select products and quantities for delivery</p>
      </div>

      {showSuccess && (
        <Alert className="mb-6 border-green-500 bg-green-50 dark:bg-green-950">
          <CheckCircle2 className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-600">
            Order placed successfully! Track it in the My Orders section.
          </AlertDescription>
        </Alert>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {featuredProducts.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Featured Deals
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {featuredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    cart={cart}
                    bulkType={bulkType}
                    updateQuantity={updateQuantity}
                    setBulkType={setBulkType}
                    getProductPrice={getProductPrice}
                    brandColors={brandColors}
                    brandBadgeColors={brandBadgeColors}
                  />
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="text-xl font-semibold mb-4">All Products</h2>
            <Tabs value={selectedBrand} onValueChange={setSelectedBrand} className="mb-4">
              <TabsList className="w-full justify-start overflow-x-auto">
                {brands.map((brand) => (
                  <TabsTrigger key={brand} value={brand} className="capitalize">
                    {brand === "all" ? "All Brands" : brand}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
            <div className="grid md:grid-cols-2 gap-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  cart={cart}
                  bulkType={bulkType}
                  updateQuantity={updateQuantity}
                  setBulkType={setBulkType}
                  getProductPrice={getProductPrice}
                  brandColors={brandColors}
                  brandBadgeColors={brandBadgeColors}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" />
                Order Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="address">Delivery Address</Label>
                <Textarea
                  id="address"
                  placeholder="Enter your delivery address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Your contact number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="space-y-2 border-t pt-4">
                <Label className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Schedule Delivery (Optional)
                </Label>
                <Input
                  type="date"
                  min={minDate}
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                />
                {scheduledDate && (
                  <>
                    <Select value={timeSlot} onValueChange={(v: any) => setTimeSlot(v)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="morning">Morning (8AM - 12PM)</SelectItem>
                        <SelectItem value="afternoon">Afternoon (12PM - 4PM)</SelectItem>
                        <SelectItem value="evening">Evening (4PM - 8PM)</SelectItem>
                      </SelectContent>
                    </Select>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="recurring"
                        checked={isRecurring}
                        onChange={(e) => setIsRecurring(e.target.checked)}
                        className="rounded"
                      />
                      <Label htmlFor="recurring" className="text-sm cursor-pointer">
                        Make this a recurring order
                      </Label>
                    </div>
                    {isRecurring && (
                      <Select value={recurringFrequency} onValueChange={(v: any) => setRecurringFrequency(v)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="weekly">Weekly</SelectItem>
                          <SelectItem value="biweekly">Bi-weekly</SelectItem>
                          <SelectItem value="monthly">Monthly</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  </>
                )}
              </div>

              <div className="space-y-2 border-t pt-4">
                <Label className="flex items-center gap-2">
                  <Tag className="h-4 w-4" />
                  Promo Code
                </Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                  />
                  <Button variant="outline" onClick={handleApplyPromo}>
                    Apply
                  </Button>
                </div>
                {promoMessage && (
                  <p className={`text-sm ${promoDiscount > 0 ? "text-green-600" : "text-red-600"}`}>{promoMessage}</p>
                )}
              </div>

              {loyaltyInfo.discount > 0 && (
                <div className="space-y-2 border-t pt-4">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="loyalty"
                      checked={useLoyaltyPoints}
                      onChange={(e) => setUseLoyaltyPoints(e.target.checked)}
                      className="rounded"
                    />
                    <Label htmlFor="loyalty" className="text-sm cursor-pointer">
                      Use {loyaltyInfo.tier.toUpperCase()} discount ({loyaltyInfo.discount}% off)
                    </Label>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="notes">Delivery Notes (Optional)</Label>
                <Textarea
                  id="notes"
                  placeholder="Any special instructions..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                />
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Items:</span>
                  <span className="font-semibold">{getTotalItems()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal:</span>
                  <span className="font-semibold">KES {getSubtotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery Fee:</span>
                  <span className="font-semibold">KES {getDeliveryFee().toFixed(2)}</span>
                </div>
                {promoDiscount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Promo Discount:</span>
                    <span className="font-semibold">-KES {promoDiscount.toFixed(2)}</span>
                  </div>
                )}
                {getLoyaltyDiscount() > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Loyalty Discount:</span>
                    <span className="font-semibold">-KES {getLoyaltyDiscount().toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-bold border-t pt-2">
                  <span>Total Amount:</span>
                  <span className="text-primary">KES {getTotalAmount().toFixed(2)}</span>
                </div>
              </div>

              <Button
                className="w-full"
                size="lg"
                onClick={handlePlaceOrder}
                disabled={getTotalItems() === 0 || !address || !phone}
              >
                Place Order
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function ProductCard({
  product,
  cart,
  bulkType,
  updateQuantity,
  setBulkType,
  getProductPrice,
  brandColors,
  brandBadgeColors,
}: any) {
  const quantity = cart[product.id] || 0
  const bulk = bulkType[product.id] || "single"

  return (
    <Card className="relative overflow-hidden">
      <div
        className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${brandColors[product.brand as keyof typeof brandColors]}`}
      />

      {product.discount && (
        <div className="absolute top-2 right-2 z-10">
          <Badge variant="destructive" className="text-xs font-bold">
            {product.discount.percentage}% OFF
          </Badge>
        </div>
      )}

      <CardHeader className="pb-3">
        <div className="aspect-square relative mb-3 bg-muted rounded-lg overflow-hidden">
          <div
            className={`absolute inset-0 bg-gradient-to-br ${brandColors[product.brand as keyof typeof brandColors]} opacity-10`}
          />
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute bottom-2 left-2">
            <Badge className={`${brandBadgeColors[product.brand as keyof typeof brandBadgeColors]} text-xs`}>
              {product.brand}
            </Badge>
          </div>
        </div>

        <div className="space-y-1">
          <CardTitle className="text-base leading-tight">{product.name}</CardTitle>
          <CardDescription className="text-xs line-clamp-1">{product.size}</CardDescription>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 pt-0">
        {product.bulkPricing && (
          <div className="grid grid-cols-4 gap-1">
            <Button
              variant={bulk === "single" ? "default" : "outline"}
              size="sm"
              onClick={() => setBulkType((prev: any) => ({ ...prev, [product.id]: "single" }))}
              className="text-xs h-auto py-1 px-1 flex-col"
            >
              <span className="text-[10px]">1x</span>
              <span className="font-bold">
                {product.discount
                  ? (product.price * (1 - product.discount.percentage / 100)).toFixed(0)
                  : product.price}
              </span>
            </Button>
            <Button
              variant={bulk === "dozen" ? "default" : "outline"}
              size="sm"
              onClick={() => setBulkType((prev: any) => ({ ...prev, [product.id]: "dozen" }))}
              className="text-xs h-auto py-1 px-1 flex-col"
            >
              <span className="text-[10px]">12x</span>
              <span className="font-bold">{product.bulkPricing.dozen}</span>
            </Button>
            <Button
              variant={bulk === "box" ? "default" : "outline"}
              size="sm"
              onClick={() => setBulkType((prev: any) => ({ ...prev, [product.id]: "box" }))}
              className="text-xs h-auto py-1 px-1 flex-col"
            >
              <span className="text-[10px]">24x</span>
              <span className="font-bold">{product.bulkPricing.box}</span>
            </Button>
            <Button
              variant={bulk === "wholesale" ? "default" : "outline"}
              size="sm"
              onClick={() => setBulkType((prev: any) => ({ ...prev, [product.id]: "wholesale" }))}
              className="text-xs h-auto py-1 px-1 flex-col"
            >
              <span className="text-[10px]">50+</span>
              <span className="font-bold">{product.bulkPricing.wholesale}</span>
            </Button>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="text-xl font-bold text-primary">
            KES {quantity > 0 ? (getProductPrice(product, quantity) / quantity).toFixed(0) : product.price.toFixed(0)}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 bg-transparent"
              onClick={() => updateQuantity(product.id, -1)}
              disabled={!cart[product.id]}
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="w-8 text-center font-semibold">{quantity}</span>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 bg-transparent"
              onClick={() => updateQuantity(product.id, 1)}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
