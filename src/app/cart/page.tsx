"use client"

import { Navbar } from "@/components/Navbar"
import { Button } from "@/components/ui/button"
import { useCart } from "@/context/CartContext"
import { Trash2, ArrowRight } from "lucide-react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"

export default function CartPage() {
    const { items, removeItem, updateQuantity, total } = useCart()

    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            <div className="container px-4 md:px-6 pt-24 pb-12">
                <h1 className="text-3xl font-bold tracking-tight mb-8">Your Cart</h1>

                {items.length === 0 ? (
                    <div className="text-center py-20 space-y-4">
                        <p className="text-lg text-muted-foreground">Your cart is empty.</p>
                        <Link href="/menu">
                            <Button>Browse Menu</Button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2 space-y-4">
                            <AnimatePresence mode="popLayout">
                                {items.map((item) => (
                                    <motion.div
                                        layout
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        key={item.id}
                                        className="flex items-center gap-4 p-4 bg-card border border-border rounded-lg"
                                    >
                                        <div className="h-16 w-16 bg-muted rounded-md overflow-hidden flex-shrink-0">
                                            <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-bold truncate">{item.name}</h3>
                                            <p className="text-sm text-primary font-medium">${item.price}</p>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="flex items-center border border-input rounded-md">
                                                <button
                                                    className="px-2 py-1 hover:bg-accent"
                                                    onClick={() => updateQuantity(item.id, -1)}
                                                >-</button>
                                                <span className="px-2 text-sm">{item.quantity}</span>
                                                <button
                                                    className="px-2 py-1 hover:bg-accent"
                                                    onClick={() => updateQuantity(item.id, 1)}
                                                >+</button>
                                            </div>
                                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={() => removeItem(item.id)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>

                        <div className="space-y-6">
                            <div className="bg-card border border-border rounded-xl p-6 space-y-4">
                                <h3 className="font-bold text-lg">Order Summary</h3>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Subtotal</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Delivery</span>
                                    <span>$2.50</span>
                                </div>
                                <div className="border-t border-border pt-4 flex justify-between font-bold text-lg">
                                    <span>Total</span>
                                    <span className="text-primary">${(total + 2.50).toFixed(2)}</span>
                                </div>
                                <Link href="/checkout" className="block w-full">
                                    <Button className="w-full h-12 text-lg">
                                        Checkout <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </main>
    )
}
