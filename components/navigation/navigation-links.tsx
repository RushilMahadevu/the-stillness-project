"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Navigations } from "@/settings/navigation"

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
            {item.href === "/" && (
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z" />
              </svg>
            )}
            <span>{item.title}</span>
          </Link>
        )
      })}
    </>
  )
}
