"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <span className="text-sm font-bold text-primary-foreground">CC</span>
            </div>
            <span className="text-lg font-semibold">Crises Control</span>
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            <Link href="#platform" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Platform
            </Link>
            <Link href="#solutions" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Solutions
            </Link>
            <Link href="#craig" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              CRAiG
            </Link>
            <Link href="#customers" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Customers
            </Link>
          </nav>
        </div>
        <div className="hidden items-center gap-4 md:flex">
          <Button variant="ghost" size="sm">
            Sign In
          </Button>
          <Button size="sm">Book a Demo</Button>
        </div>
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {mobileMenuOpen && (
        <div className="border-t border-border/40 bg-background px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            <Link href="#platform" className="text-sm text-muted-foreground">Platform</Link>
            <Link href="#solutions" className="text-sm text-muted-foreground">Solutions</Link>
            <Link href="#craig" className="text-sm text-muted-foreground">CRAiG</Link>
            <Link href="#customers" className="text-sm text-muted-foreground">Customers</Link>
            <div className="flex flex-col gap-2 pt-4">
              <Button variant="ghost" size="sm">Sign In</Button>
              <Button size="sm">Book a Demo</Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
