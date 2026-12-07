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
            className="text-sm font-medium tracking-tight text-foreground hover:text-primary transition-colors py-2"
          >
            Akhilesh Yadav
          </a>

          <nav className="hidden md:flex items-center gap-5 lg:gap-6" aria-label="Primary">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13px] text-muted-foreground hover:text-foreground transition-colors py-1"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/resume"
              className="text-[13px] font-medium text-foreground underline underline-offset-4 decoration-border hover:decoration-primary transition-colors py-1"
            >
              Resume
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            className="md:hidden h-10 w-10 -mr-2 flex items-center justify-center text-muted-foreground hover:text-foreground rounded-md"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {isOpen && (
          <nav
            className="md:hidden pb-4 pt-2 border-t border-border flex flex-col"
            aria-label="Mobile"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="py-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/resume"
              onClick={() => setIsOpen(false)}
              className="py-2.5 text-sm font-medium text-foreground"
            >
              Resume
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
