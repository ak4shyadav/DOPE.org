"use client"

import { Navbar } from "@/components/Navbar"
import { Button } from "@/components/ui/button"
import { useCart } from "@/context/CartContext"
import { useState } from "react"
import { motion } from "framer-motion"

export default function CheckoutPage() {
    const { total, clearCart } = useCart()
    const [paymentMethod, setPaymentMethod] = useState<"COD" | "ONLINE">("ONLINE")
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)

    const handleCheckout = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        // Simulate API call / Stripe processing
        setTimeout(() => {
            setLoading(false)
            setSuccess(true)
            clearCart()
        }, 2000)
    }

    if (success) {
        return (
            <main className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center space-y-6 max-w-md"
                >
                    <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                        <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h1 className="text-3xl font-bold">Order Confirmed!</h1>
                    <p className="text-muted-foreground">Thank you for ordering with DOPE. Your food is being prepared.</p>
                    <Button onClick={() => window.location.href = '/'} variant="outline">
                        Return Home
                    </Button>
                </motion.div>
            </main>
        )
    }

    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            <div className="container px-4 md:px-6 pt-24 pb-12 max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold tracking-tight mb-8">Checkout</h1>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Form */}
                    <form onSubmit={handleCheckout} className="space-y-6">
                        <div className="space-y-4">
                            <h3 className="font-bold text-lg">Contact Information</h3>
                            <input required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus:ring-2 focus:ring-primary" placeholder="Name" />
                            <input required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus:ring-2 focus:ring-primary" placeholder="Phone Number" />
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-bold text-lg">Delivery Address</h3>
                            <textarea required className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus:ring-2 focus:ring-primary" placeholder="Full Address" />
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-bold text-lg">Payment Method</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div
                                    className={`p-4 border rounded-lg cursor-pointer transition-all ${paymentMethod === 'ONLINE' ? 'border-primary bg-primary/10' : 'border-input'}`}
                                    onClick={() => setPaymentMethod('ONLINE')}
                                >
                                    <span className="font-bold">Pay Online</span>
                                    <p className="text-xs text-muted-foreground">Credit Card via Stripe</p>
                                </div>
                                <div
                                    className={`p-4 border rounded-lg cursor-pointer transition-all ${paymentMethod === 'COD' ? 'border-primary bg-primary/10' : 'border-input'}`}
                                    onClick={() => setPaymentMethod('COD')}
                                >
                                    <span className="font-bold">Cash on Delivery</span>
                                    <p className="text-xs text-muted-foreground">Pay when you eat</p>
                                </div>
                            </div>
                        </div>

                        <Button type="submit" className="w-full h-12 text-lg" disabled={loading}>
                            {loading ? "Processing..." : `Pay $${(total + 2.50).toFixed(2)}`}
                        </Button>
                    </form>

                    {/* Mini Summary */}
                    <div className="bg-muted/30 p-6 rounded-xl h-fit">
                        <h3 className="font-bold mb-4">Order Total</h3>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span>Items</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Delivery</span>
                                <span>$2.50</span>
                            </div>
                            <div className="flex justify-between font-bold text-lg pt-4 border-t border-border">
                                <span>Total</span>
                                <span>${(total + 2.50).toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}
