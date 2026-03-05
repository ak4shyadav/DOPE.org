import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/Hero"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />

      {/* Footer placeholder */}
      <footer className="py-8 text-center text-sm text-muted-foreground border-t border-border/40 mt-20">
        <p>© 2026 DOPE. All rights reserved.</p>
      </footer>
    </main>
  )
}
