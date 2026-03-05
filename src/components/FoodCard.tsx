"use client"

import { Button } from "./ui/button"
import { motion } from "framer-motion"
import { Plus, Minus } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

// Fallback interface if Prisma client isn't generated yet
interface FoodItemProps {
    id: string
    name: string
    description: string
    price: number
    category: string
    image: string
}

export function FoodCard({ item }: { item: FoodItemProps }) {
    const [quantity, setQuantity] = useState(0)

    const handleAdd = () => setQuantity(prev => prev + 1)
    const handleRemove = () => setQuantity(prev => Math.max(0, prev - 1))

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="group relative overflow-hidden rounded-xl border border-border bg-card/50 backdrop-blur-sm p-4 transition-all hover:bg-card hover:border-primary/50"
        >
            <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-muted relative">
                {/* Placeholder for real image or next/image */}
                <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60" />

                <div className="absolute bottom-2 left-2 right-2 flex justify-between items-end">
                    <span className={cn(
                        "px-2 py-1 text-xs font-bold rounded-full",
                        item.category === "Veg" ? "bg-green-600 text-white" : "bg-red-600 text-white"
                    )}>
                        {item.category.toUpperCase()}
                    </span>
                    <span className="text-lg font-bold text-white">${item.price}</span>
                </div>
            </div>

            <div className="mt-4 space-y-2">
                <h3 className="line-clamp-1 text-lg font-bold">{item.name}</h3>
                <p className="line-clamp-2 text-sm text-muted-foreground min-h-[40px]">
                    {item.description}
                </p>
            </div>

            <div className="mt-4 flex items-center gap-2">
                {quantity === 0 ? (
                    <Button onClick={handleAdd} className="w-full relative overflow-hidden group/btn">
                        <span className="relative z-10">Add to Cart</span>
                        <motion.div
                            className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform"
                        />
                    </Button>
                ) : (
                    <div className="flex w-full items-center justify-between rounded-md border border-input bg-background/50 p-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={handleRemove}>
                            <Minus className="h-4 w-4" />
                        </Button>
                        <span className="text-sm font-bold w-full text-center">{quantity}</span>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-primary" onClick={handleAdd}>
                            <Plus className="h-4 w-4" />
                        </Button>
                    </div>
                )}
            </div>
        </motion.div>
    )
}
