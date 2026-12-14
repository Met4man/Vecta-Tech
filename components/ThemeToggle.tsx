"use client"

import { useEffect, useState } from "react"
import { Moon, Sun } from "./icons"

export type Theme = "light" | "dark"

/** Shared with the pre-paint script in app/layout.tsx. Keep the two in step. */
export const THEME_KEY = "vt-theme"

export default function ThemeToggle() {
  // null until mounted. The server cannot know the visitor's theme, so the
  // button renders inert on the server and fills in after hydration; this is
  // what keeps the markup identical on both sides.
  const [theme, setTheme] = useState<Theme | null>(null)

  useEffect(() => {
    const now = (document.documentElement.dataset.theme as Theme) || "light"
    setTheme(now)

    // Follow the system only while the visitor has expressed no preference.
    const mq = window.matchMedia("(prefers-color-scheme: dark)")
    const onSystem = (e: MediaQueryListEvent) => {
      try {
        if (localStorage.getItem(THEME_KEY)) return
      } catch {
        return
      }
      const next: Theme = e.matches ? "dark" : "light"
      document.documentElement.dataset.theme = next
      setTheme(next)
    }
    mq.addEventListener("change", onSystem)
    return () => mq.removeEventListener("change", onSystem)
  }, [])

  function flip() {
    const next: Theme = theme === "dark" ? "light" : "dark"
    document.documentElement.dataset.theme = next
    setTheme(next)
    try {
      localStorage.setItem(THEME_KEY, next)
    } catch {
      // Private mode or blocked storage: the theme still changes for this page.
    }
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute("content", next === "dark" ? "#110826" : "#f7f3ff")
  }

  const dark = theme === "dark"
  return (
    <button
      type="button"
      className="theme-btn"
      onClick={flip}
      aria-label={theme === null ? "Switch theme" : dark ? "Switch to light theme" : "Switch to dark theme"}
      title={dark ? "Light theme" : "Dark theme"}
    >
      <span className="theme-ic" data-on={theme === null ? undefined : dark ? "moon" : "sun"}>
        <Sun size={18} />
        <Moon size={18} />
      </span>
    </button>
  )
}
