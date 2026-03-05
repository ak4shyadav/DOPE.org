"use client"

import { Navbar } from "@/components/Navbar"
import { motion } from "framer-motion"

// Mock Orders
const MOCK_ORDERS = [
    {
        id: "ord_12345",
        date: "2024-02-01T19:30:00",
        total: 35.50,
        status: "DELIVERED",
        items: [
            { name: "Margherita Logic", quantity: 2 },
            { name: "Pepsi", quantity: 1 }
        ]
    },
    {
        id: "ord_67890",
        date: "2024-01-28T20:15:00",
        total: 18.99,
        status: "DELIVERED",
        items: [
            { name: "Chicken Dominator Data", quantity: 1 }
        ]
    }
]

export default function OrderHistoryPage() {
    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            <div className="container px-4 md:px-6 pt-24 pb-12">
                <h1 className="text-3xl font-bold tracking-tight mb-8">Order History</h1>

                <div className="space-y-6">
                    {MOCK_ORDERS.map((order, i) => (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            key={order.id}
                            className="bg-card border border-border rounded-xl p-6 flex flex-col md:flex-row justify-between gap-4"
                        >
                            <div className="space-y-2">
                                <div className="flex items-center gap-4">
                                    <span className="font-bold text-lg">#{order.id}</span>
                                    <span className="text-sm text-muted-foreground">{new Date(order.date).toLocaleDateString()}</span>
                                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${order.status === 'DELIVERED' ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500/20 text-yellow-500'}`}>
                                        {order.status}
                                    </span>
                                </div>
                                <div className="text-sm text-muted-foreground">
                                    {order.items.map(item => `${item.quantity}x ${item.name}`).join(", ")}
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <span className="font-bold text-xl">${order.total.toFixed(2)}</span>
                                {/* <Button variant="outline" size="sm">View Details</Button> */}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </main>
    )
}
