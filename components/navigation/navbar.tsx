"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { PixelIcon } from "@/components/ui/pixel-icon"
import { MobileMenu } from "@/components/navigation/mobile-menu"
import { NavigationLinks } from "@/components/navigation/navigation-links"
import { ModeToggle } from "@/components/navigation/theme-toggle"

export function Navbar() {
  const pathname = usePathname()
  const home = pathname === "/"
  const [pastIntro, setPastIntro] = useState(false)

  useEffect(() => {
    if (!home) {
      setPastIntro(false)
      return
    }

    const intro = document.getElementById("home-intro")
    if (!intro) return

    const observer = new IntersectionObserver(
      ([entry]) => setPastIntro(!entry.isIntersecting),
      { rootMargin: "-88px 0px 0px" }
    )
    observer.observe(intro)
    return () => observer.disconnect()
  }, [home])

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header
        className={home ? "site-header site-header-home" : "site-header"}
        data-revealed={!home || pastIntro}
        inert={home && !pastIntro}
      >
        <div className="site-header-inner">
          <Link className="site-wordmark" href="/">
            <span className="brand-mark">
              <PixelIcon name="save" />
            </span>
            <span>The Stillness Project</span>
          </Link>
          <nav className="desktop-navigation" aria-label="Main navigation">
            <NavMenu />
          </nav>
          <div className="header-tools">
            <ModeToggle />
            <MobileMenu />
          </div>
        </div>
      </header>
    </>
  )
}
export function NavMenu({ isSheet = false }: { isSheet?: boolean }) {
  return <NavigationLinks isSheet={isSheet} />
}
