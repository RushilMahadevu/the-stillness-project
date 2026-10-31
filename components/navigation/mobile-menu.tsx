"use client"

import { useRef } from "react"

import { NavigationLinks } from "@/components/navigation/navigation-links"

export function MobileMenu() {
  const menu = useRef<HTMLDetailsElement>(null)
  const close = () => {
    if (menu.current) menu.current.open = false
  }
  return (
    <details
      ref={menu}
      className="mobile-navigation"
      onKeyDown={(event) => {
        if (event.key === "Escape") close()
      }}
    >
      <summary>Menu</summary>
      <nav aria-label="Mobile navigation">
        <NavigationLinks onNavigate={close} />
      </nav>
    </details>
  )
}
