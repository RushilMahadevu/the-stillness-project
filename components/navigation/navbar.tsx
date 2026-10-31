import Link from "next/link"

import { MobileMenu } from "@/components/navigation/mobile-menu"
import { NavigationLinks } from "@/components/navigation/navigation-links"
import { ModeToggle } from "@/components/navigation/theme-toggle"

export function Navbar() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <div className="site-header-inner">
          <Link className="site-wordmark" href="/">
            <span className="brand-mark" aria-hidden="true">
              ◒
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
