"use client"

import Link from "next/link"
import { ShoppingBag, Menu as MenuIcon, X } from "lucide-react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "./ui/button"
import { cn } from "@/lib/utils"

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <header
            className={cn(
                "fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent",
                isScrolled ? "bg-background/80 backdrop-blur-md border-border/40 py-2" : "bg-transparent py-4"
            )}
        >
            <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <span className="text-2xl font-bold tracking-tighter text-foreground group-hover:text-primary transition-colors">DOPE</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
                        Home
                    </Link>
                    <Link href="/menu" className="text-sm font-medium hover:text-primary transition-colors">
                        Menu
                    </Link>
                    <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">
                        Contact
                    </Link>
                    <Link href="/orders" className="text-sm font-medium hover:text-primary transition-colors">
                        Orders
                    </Link>
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" className="relative" aria-label="Cart">
                        <ShoppingBag className="h-5 w-5" />
                        <span className="absolute top-0 right-0 h-2 w-2 bg-primary rounded-full animate-pulse" />
                    </Button>

                    <div className="hidden md:flex gap-2">
                        <Link href="/login">
                            <Button variant="ghost" size="sm">Login</Button>
                        </Link>
                        <Link href="/menu">
                            <Button size="sm" className="font-bold">Order Now</Button>
                        </Link>
                    </div>

                    <Button
                        variant="ghost"
                        size="icon"
                        className="md:hidden"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
                    </Button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-background border-b border-border"
                    >
                        <nav className="flex flex-col p-4 gap-4">
                            <Link onClick={() => setMobileMenuOpen(false)} href="/" className="text-lg font-medium">Home</Link>
                            <Link onClick={() => setMobileMenuOpen(false)} href="/menu" className="text-lg font-medium">Menu</Link>
                            <Link onClick={() => setMobileMenuOpen(false)} href="/contact" className="text-lg font-medium">Contact</Link>
                            <div className="flex flex-col gap-2 mt-4">
                                <Button className="w-full">Order Now</Button>
                                <Button variant="outline" className="w-full">Login</Button>
                            </div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}
