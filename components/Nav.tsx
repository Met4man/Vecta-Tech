"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { site, servicesNav, products, real } from "@/lib/site"
import { track } from "@/lib/track"
import { Arrow, Close, Code, Down, Logo, Menu, Shield, productIcon } from "./icons"
import ThemeToggle from "./ThemeToggle"

type Drop = "services" | "products" | null

export default function Nav() {
  const path = usePathname()
  const [open, setOpen] = useState<Drop>(null)
  const [sheet, setSheet] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on()
    window.addEventListener("scroll", on, { passive: true })
    return () => window.removeEventListener("scroll", on)
  }, [])

  // close menus on navigation
  useEffect(() => {
    setOpen(null)
    setSheet(false)
  }, [path])

  useEffect(() => {
    if (!open && !sheet) return
    const away = (e: PointerEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) {
        setOpen(null)
        setSheet(false)
      }
    }
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null)
        setSheet(false)
      }
    }
    document.addEventListener("pointerdown", away)
    document.addEventListener("keydown", esc)
    return () => {
      document.removeEventListener("pointerdown", away)
      document.removeEventListener("keydown", esc)
    }
  }, [open, sheet])

  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href)) || undefined

  // Hidden until a customer app exists  -  a dead "Sign in" is worse than none.
  const login = real(site.loginUrl)

  const productItems = products.map((p) => ({ label: p.name, href: `/products/${p.slug}`, text: p.short, slug: p.slug }))

  const dropdown = (key: Exclude<Drop, null>, label: string, base: string, items: { label: string; href: string; text?: string; slug?: string }[], all: string) => (
    <div className="drop" onMouseEnter={() => setOpen(key)} onMouseLeave={() => setOpen(null)}>
      <button type="button" className="nav-link" aria-expanded={open === key} data-active={active(base)} onClick={() => setOpen((o) => (o === key ? null : key))}>
        {label} <Down size={14} className="caret" />
      </button>
      <div className="drop-panel" data-open={open === key || undefined}>
        {items.map((it, i) => {
          const Ic = it.slug ? productIcon[it.slug] : i === 0 ? Code : Shield
          return (
            <Link key={it.href} href={it.href} className="drop-item" tabIndex={open === key ? 0 : -1}>
              <span className="drop-ic"><Ic size={19} /></span>
              <span>
                <b>{it.label}</b>
                <small>{it.text}</small>
              </span>
            </Link>
          )
        })}
        <Link href={base} className="drop-all" tabIndex={open === key ? 0 : -1}>
          {all} <Arrow size={16} />
        </Link>
      </div>
    </div>
  )

  return (
    <header className="nav" data-scrolled={scrolled || undefined}>
      <div className="nav-in" ref={box}>
        <Link href="/" className="brand" aria-label={`${site.brand} home`}>
          <Logo />
          <span>{site.brand}</span>
        </Link>
        <nav className="nav-links" aria-label="Primary">
          <Link href="/about" className="nav-link" data-active={active("/about")}>About</Link>
          {dropdown("services", "Services", "/services", servicesNav, "All services")}
          {dropdown("products", "Products", "/products", productItems, "All products")}
          <Link href="/work" className="nav-link" data-active={active("/work")}>Work</Link>
          <Link href="/pricing" className="nav-link" data-active={active("/pricing")}>Pricing</Link>
        </nav>
        <div className="nav-end">
          {login ? (
            <a href={login} className="nav-link hide-sm" onClick={() => track("cta_click", { label: "nav_sign_in" })}>Sign in</a>
          ) : null}
          <ThemeToggle />
          <Link href="/contact" className="btn btn-dark btn-sm hide-sm" onClick={() => track("cta_click", { label: "nav_primary" })}>Start a project</Link>
          <button type="button" className="burger" aria-label={sheet ? "Close menu" : "Open menu"} aria-expanded={sheet} onClick={() => setSheet((s) => !s)}>
            {sheet ? <Close size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <div className="sheet" data-open={sheet || undefined}>
          <Link href="/" tabIndex={sheet ? 0 : -1}>Home <Arrow size={16} /></Link>
          <Link href="/about" tabIndex={sheet ? 0 : -1}>About <Arrow size={16} /></Link>
          <p className="grp">Services</p>
          {servicesNav.map((s) => (
            <Link key={s.href} href={s.href} className="sub" tabIndex={sheet ? 0 : -1}>{s.label} <Arrow size={16} /></Link>
          ))}
          <p className="grp">Products</p>
          {productItems.map((s) => (
            <Link key={s.href} href={s.href} className="sub" tabIndex={sheet ? 0 : -1}>{s.label} <Arrow size={16} /></Link>
          ))}
          <Link href="/work" tabIndex={sheet ? 0 : -1}>Work <Arrow size={16} /></Link>
          <Link href="/pricing" tabIndex={sheet ? 0 : -1}>Pricing <Arrow size={16} /></Link>
          <Link href="/contact" tabIndex={sheet ? 0 : -1}>Start a project <Arrow size={16} /></Link>
          {login ? <a href={login} tabIndex={sheet ? 0 : -1}>Sign in <Arrow size={16} /></a> : null}
        </div>
      </div>
      <span className="progress" aria-hidden="true" />
    </header>
  )
}
