"use client"

import * as React from "react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import { PixelIcon } from "@/components/ui/pixel-icon"

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      className="theme-toggle cursor-pointer"
    >
      <span className="dark:hidden">
        <PixelIcon name="moon" />
      </span>
      <span className="hidden dark:inline-flex">
        <PixelIcon name="sun" />
      </span>
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
