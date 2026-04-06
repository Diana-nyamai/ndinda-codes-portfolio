"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { Monitor, Sun, Moon } from "lucide-react"

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="inline-flex items-center gap-1 p-1 rounded-md bg-muted/50 border border-border/50">
        <div className="h-5 w-5 rounded bg-muted animate-pulse" />
        <div className="h-5 w-5 rounded bg-muted animate-pulse" />
        <div className="h-5 w-5 rounded bg-muted animate-pulse" />
      </div>
    )
  }

  const currentTheme = theme || "system"

  return (
    <div className="inline-flex items-center gap-1 p-1 rounded-md bg-muted/30 border border-border/50">
      <button
        onClick={() => setTheme("system")}
        className={`flex items-center justify-center h-5 w-5 rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1 active:scale-95 ${
          currentTheme === "system"
            ? "bg-background border border-border shadow-sm"
            : "bg-transparent hover:bg-muted/50 border border-transparent"
        }`}
        aria-label="System theme"
        title="System (follows device settings)"
      >
        <Monitor className="h-2.5 w-2.5 text-foreground" strokeWidth={2} />
      </button>
      <button
        onClick={() => setTheme("light")}
        className={`flex items-center justify-center h-5 w-5 rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1 active:scale-95 ${
          currentTheme === "light"
            ? "bg-background border border-border shadow-sm"
            : "bg-transparent hover:bg-muted/50 border border-transparent"
        }`}
        aria-label="Light theme"
        title="Light mode"
      >
        <Sun className="h-2.5 w-2.5 text-foreground" strokeWidth={2} />
      </button>
      <button
        onClick={() => setTheme("dark")}
        className={`flex items-center justify-center h-5 w-5 rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1 active:scale-95 ${
          currentTheme === "dark"
            ? "bg-background border border-border shadow-sm"
            : "bg-transparent hover:bg-muted/50 border border-transparent"
        }`}
        aria-label="Dark theme"
        title="Dark mode"
      >
        <Moon className="h-2.5 w-2.5 text-foreground" strokeWidth={2} />
      </button>
    </div>
  )
}
