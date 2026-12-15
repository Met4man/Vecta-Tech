"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react"
import { site, servicesNav, products, real } from "@/lib/site"
import { track } from "@/lib/track"
import { Arrow, Code, Down, Logo, Shield, productIcon } from "./icons"
import ThemeToggle from "./ThemeToggle"

type Drop = "services" | "products" | null

export default function Nav() {
  const path = usePathname()
  const [open, setOpen] = useState<Drop>(null)
  const [sheet, setSheet] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const sheetBox = useRef<HTMLDivElement>(null)
  const burger = useRef<HTMLButtonElement>(null)
  const cta = useRef<HTMLAnchorElement>(null)

  // The bar follows the template: solid past the top, hidden while travelling
  // down, back as soon as the visitor scrolls up.
  useEffect(() => {
    let last = window.scrollY
    let raf = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const y = window.scrollY
        const bar = document.querySelector(".nav")
        if (!bar) return
        bar.toggleAttribute("data-scrolled", y > 40)
        if (sheet) bar.removeAttribute("data-navhide")
        else if (y > last + 4 && y > 400) bar.setAttribute("data-navhide", "")
        else if (y < last - 4) bar.removeAttribute("data-navhide")
        last = y
      })
    }
    on()
    window.addEventListener("scroll", on, { passive: true })
    return () => {
      window.removeEventListener("scroll", on)
      cancelAnimationFrame(raf)
    }
  }, [sheet])

  // close menus on navigation
  useEffect(() => {
    setOpen(null)
    setSheet(false)
  }, [path])

  useEffect(() => {
    if (!open && !sheet) return
    const away = (e: PointerEvent) => {
      const target = e.target as Node
      if (box.current?.contains(target) || sheetBox.current?.contains(target)) return
      setOpen(null)
      setSheet(false)
    }
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setOpen(null)
      setSheet(false)
      // Escape from the sheet hands focus back to the control that opened it;
      // otherwise focus is left on a link that has just been hidden, and the
      // next Tab starts again from the top of the document.
      if (sheet) burger.current?.focus()
    }
    document.addEventListener("pointerdown", away)
    document.addEventListener("keydown", esc)
    return () => {
      document.removeEventListener("pointerdown", away)
      document.removeEventListener("keydown", esc)
    }
  }, [open, sheet])

  // The call-to-action leans toward the pointer, like the template's buttons.
  const lean = (e: ReactPointerEvent<HTMLAnchorElement>) => {
    const el = cta.current
    if (!el || e.pointerType !== "mouse") return
    const r = el.getBoundingClientRect()
    el.style.transition = "transform .4s cubic-bezier(.2,.8,.2,1)"
    el.style.transform = `translate3d(${(e.clientX - r.left - r.width / 2) * 0.22}px, ${(e.clientY - r.top - r.height / 2) * 0.32}px, 0)`
  }
  const settle = () => {
    const el = cta.current
    if (!el) return
    el.style.transition = "transform .8s cubic-bezier(.2,1.3,.3,1)"
    el.style.transform = "translate3d(0,0,0)"
  }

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

  let sheetNo = 0
  const sheetLink = (href: string, label: string, sub = false) => {
    const n = ++sheetNo
    const style = { "--i": n - 1 } as CSSProperties
    return (
      <Link key={href + label} href={href} className={sub ? "sub" : undefined} style={style} tabIndex={sheet ? 0 : -1}>
        <span className="num">{String(n).padStart(2, "0")}</span>{label}
      </Link>
    )
  }

  return (
    <>
      <header className="nav" data-menu={sheet || undefined}>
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
            <Link
              ref={cta}
              href="/contact"
              className="nav-cta"
              onPointerMove={lean}
              onPointerLeave={settle}
              onClick={() => track("cta_click", { label: "nav_primary" })}
            >
              <span>Start a project</span><Arrow size={15} className="arrow" />
            </Link>
            <button ref={burger} type="button" className="burger" aria-label={sheet ? "Close menu" : "Open menu"} aria-expanded={sheet} aria-controls="site-menu" onClick={() => setSheet((s) => !s)}>
              <span /><span />
            </button>
          </div>
        </div>
        <span className="progress" aria-hidden="true" />
      </header>
      <div id="site-menu" ref={sheetBox} className="sheet" role="dialog" aria-modal="true" aria-label="Menu" data-open={sheet || undefined}>
        {sheetLink("/", "Home")}
        {sheetLink("/about", "About")}
        <p className="grp">Services</p>
        {servicesNav.map((s) => sheetLink(s.href, s.label, true))}
        <p className="grp">Products</p>
        {productItems.map((p) => sheetLink(p.href, p.label, true))}
        {sheetLink("/work", "Work")}
        {sheetLink("/pricing", "Pricing")}
        {sheetLink("/contact", "Start a project")}
        {login ? (() => { const n = ++sheetNo; return <a key="signin" href={login} style={{ "--i": n - 1 } as CSSProperties} tabIndex={sheet ? 0 : -1}><span className="num">{String(n).padStart(2, "0")}</span>Sign in</a> })() : null}
      </div>
    </>
  )
}
