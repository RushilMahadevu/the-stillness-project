"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Navigations } from "@/settings/navigation"

import { PixelIcon } from "@/components/ui/pixel-icon"

export function NavigationLinks({
  isSheet = false,
  onNavigate,
}: {
  isSheet?: boolean
  onNavigate?: () => void
}) {
  const pathname = usePathname()

  return (
    <>
      {Navigations.map((item) => {
        const active =
          item.href === "/"
            ? pathname === "/"
            : item.href.startsWith("/docs/")
              ? pathname.startsWith("/docs/")
              : pathname === item.href || pathname.startsWith(`${item.href}/`)
        return (
          <Link
            key={item.href}
            href={item.href}
            className={isSheet ? "nav-link block py-2" : "nav-link"}
            aria-current={active ? "page" : undefined}
            onClick={onNavigate}
            title={item.href === "/" ? "Home" : undefined}
          >
            {item.href === "/" && <PixelIcon name="home" />}
            <span>{item.title}</span>
          </Link>
        )
      })}
    </>
  )
}
