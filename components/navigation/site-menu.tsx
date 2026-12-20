"use client"

import { useEffect, useRef } from "react"

import { NavigationLinks } from "@/components/navigation/navigation-links"
import { ModeToggle } from "@/components/navigation/theme-toggle"

export function SiteMenu({ visible }: { visible: boolean }) {
  const menu = useRef<HTMLDetailsElement>(null)
  const summary = useRef<HTMLElement>(null)

  const close = () => {
    if (menu.current) menu.current.open = false
  }

  useEffect(() => {
    if (!visible) close()
  }, [visible])

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !menu.current?.contains(event.target)
      ) {
        close()
      }
    }

    document.addEventListener("pointerdown", onPointerDown)
    return () => document.removeEventListener("pointerdown", onPointerDown)
  }, [])

  return (
    <details
      ref={menu}
      className="site-menu"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close()
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menu.current?.open) {
          close()
          summary.current?.focus()
        }
      }}
    >
      <summary ref={summary}>Menu</summary>
      <div className="site-menu-panel">
        <nav aria-label="Main navigation">
          <NavigationLinks onNavigate={close} />
        </nav>
        <div className="site-menu-theme">
          <span>Theme</span>
          <ModeToggle />
        </div>
      </div>
    </details>
  )
}
