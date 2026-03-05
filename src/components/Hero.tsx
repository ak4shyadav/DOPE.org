"use client"

import { Button } from "./ui/button"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

export function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-16">
            {/* Background Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
            </div>

            <div className="container px-4 md:px-6 z-10 grid gap-12 lg:grid-cols-2 lg:gap-0 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col items-start space-y-6"
                >
                    <div className="inline-block rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
                        Premium Fast Food
                    </div>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-tight">
                        DOPE <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500">
                            CRAVINGS
                        </span>
                    </h1>
                    <p className="max-w-[500px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        Experience the art of food. Premium ingredients, hygiene-first preparation, and flavors that hit different.
                    </p>
                    <div className="flex flex-col gap-2 min-[400px]:flex-row">
                        <Link href="/menu">
                            <Button size="lg" className="group text-lg h-12 px-8">
                                Order Now
                                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Button>
                        </Link>
                        <Link href="/menu">
                            <Button size="lg" variant="outline" className="text-lg h-12 px-8">
                                View Menu
                            </Button>
                        </Link>
                    </div>

                    <div className="flex items-center gap-6 text-sm text-muted-foreground pt-4">
                        <div className="flex items-center gap-2">
                            <div className="h-2 w-2 rounded-full bg-green-500" />
                            <span>30 Min Delivery</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="h-2 w-2 rounded-full bg-green-500" />
                            <span>Fresh Ingredients</span>
                        </div>
                    </div>
                </motion.div>

                {/* Visual/Image Side */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative mx-auto lg:ml-auto w-full max-w-[500px] aspect-square flex items-center justify-center"
                >
                    {/* Abstract representation of food/plate since we don't have assets yet. 
              Using css shapes to look like a floating burger/pizza composition */}
                    <div className="relative w-64 h-64 md:w-80 md:h-80 bg-gradient-to-tr from-orange-400 to-red-600 rounded-full shadow-2xl flex items-center justify-center animate-float">
                        <div className="absolute inset-2 border-4 border-white/20 rounded-full border-dashed animate-spin-slow" />
                        <span className="text-9xl">🍕</span>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
