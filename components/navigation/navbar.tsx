"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { NavigationLinks } from "@/components/navigation/navigation-links"
import { SiteMenu } from "@/components/navigation/site-menu"

export function Navbar() {
  const pathname = usePathname()
  const home = pathname === "/"
  const [pastIntro, setPastIntro] = useState(false)
  const revealed = !home || pastIntro

  useEffect(() => {
    if (!home) {
      setPastIntro(false)
      return
    }

    const intro = document.getElementById("home-intro")
    if (!intro) return

    const observer = new IntersectionObserver(
      ([entry]) => setPastIntro(!entry.isIntersecting),
      { rootMargin: "144px 0px 0px" }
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
        data-revealed={revealed}
        inert={!revealed}
      >
        <div className="site-header-inner">
          <Link className="site-wordmark" href="/">
            The Stillness Project
          </Link>
          <SiteMenu visible={revealed} />
        </div>
        {home && <div className="home-scroll-progress" aria-hidden="true" />}
      </header>
    </>
  )
}
export function NavMenu({ isSheet = false }: { isSheet?: boolean }) {
  return <NavigationLinks isSheet={isSheet} />
}
