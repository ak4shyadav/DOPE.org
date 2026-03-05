"use client"

import { Navbar } from "@/components/Navbar"
import { FoodCard } from "@/components/FoodCard"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"

// Mock data until DB is ready
const MOCK_ITEMS = [
    {
        id: "1",
        name: "Margherita Logic",
        description: "Classic delight with 100% real mozzarella cheese.",
        price: 12.99,
        category: "Veg",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=80",
    },
    {
        id: "2",
        name: "Farmhouse Algorithms",
        description: "Delightful combination of onion, capsicum, tomato & grilled mushroom.",
        price: 14.99,
        category: "Veg",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80",
    },
    {
        id: "3",
        name: "Chicken Dominator Data",
        description: "Double Pepper Barbecue Chicken, Peri-Peri Chicken, Chicken Tikka.",
        price: 18.99,
        category: "Non-Veg",
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=500&q=80",
    },
    {
        id: "4",
        name: "Pepper Barbecue Byte",
        description: "Pepper barbecue chicken for that extra zing.",
        price: 16.99,
        category: "Non-Veg",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=500&q=80",
    }
]

export default function MenuPage() {
    const [filter, setFilter] = useState<"All" | "Veg" | "Non-Veg">("All")

    const filteredItems = filter === "All"
        ? MOCK_ITEMS
        : MOCK_ITEMS.filter(item => item.category === filter)

    return (
        <main className="min-h-screen bg-background pb-20">
            <Navbar />

            <div className="container px-4 md:px-6 pt-24 space-y-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <h1 className="text-3xl font-bold tracking-tight">Our Menu</h1>

                    <div className="flex items-center p-1 bg-secondary rounded-full">
                        {(["All", "Veg", "Non-Veg"] as const).map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === cat
                                        ? "bg-primary text-primary-foreground shadow-sm"
                                        : "text-muted-foreground hover:text-foreground"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredItems.map((item) => (
                            <FoodCard key={item.id} item={item} />
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </main>
    )
}
