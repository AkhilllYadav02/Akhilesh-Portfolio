"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { href: "#work", label: "Work" },
    { href: "#experience", label: "Experience" },
    { href: "#capabilities", label: "Stack" },
    { href: "#lab", label: "Lab" },
    { href: "#writing", label: "Writing" },
    { href: "#contact", label: "Contact" },
  ]

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-sm border-b border-border/80 no-print">
      <div className="editorial-container">
        <div className="flex justify-between items-center h-14">
          <a
            href="#home"
            className="text-sm font-medium tracking-tight text-foreground hover:text-primary transition-colors"
          >
            Akhilesh Yadav
          </a>

          <nav className="hidden sm:flex items-center gap-6" aria-label="Primary">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13px] text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/resume"
              className="text-[13px] font-medium text-foreground underline underline-offset-4 decoration-border hover:decoration-primary transition-colors"
            >
              Resume
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            className="sm:hidden p-1.5 text-muted-foreground hover:text-foreground"
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {isOpen && (
          <nav className="sm:hidden pb-4 pt-2 border-t border-border space-y-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block py-1 text-sm text-muted-foreground hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/resume"
              onClick={() => setIsOpen(false)}
              className="block py-1 text-sm font-medium text-foreground"
            >
              Resume
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
