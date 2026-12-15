import type { Metadata, Viewport } from "next"
import { Inter_Tight } from "next/font/google"
import "./globals.css"
import Loader from "@/components/Loader"
import Nav from "@/components/Nav"
import Footer from "@/components/Footer"
import Motion from "@/components/Motion"
import Intro from "@/components/Intro"
import MobileBar from "@/components/MobileBar"
import JsonLd from "@/components/JsonLd"
import { SITE_URL, site } from "@/lib/site"
import { organisationSchema, websiteSchema } from "@/lib/schema"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.brand} | Software engineering and cybersecurity in Tanzania`,
    template: `%s | ${site.brand}`,
  },
  description: site.description,
  applicationName: site.brand,
  keywords: [
    "software development Tanzania",
    "cybersecurity Tanzania",
    "penetration testing Dar es Salaam",
    "POS system Tanzania",
    "payroll software Tanzania",
    "ERP Tanzania",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.brand,
    title: `${site.brand} | Software engineering and cybersecurity in Tanzania`,
    description: site.description,
    url: SITE_URL,
    locale: "en_TZ",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brand} | Software engineering and cybersecurity in Tanzania`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "technology",
}

// The pre-paint script swaps this to the dark page colour when the dark theme
// is active, so the browser chrome matches the page on mobile.
export const viewport: Viewport = {
  themeColor: "#f7f3ff",
}

const interTight = Inter_Tight({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter-tight",
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={interTight.variable} suppressHydrationWarning>
      <head>
        {/*
          Runs before first paint, so the page never flashes the wrong theme.
          A stored choice wins; otherwise we follow the operating system.
          Deliberately inline and synchronous: any deferred script would paint
          the light theme first. Keep the storage key in step with
          THEME_KEY in components/ThemeToggle.tsx.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var k=\"vt-theme\",t=localStorage.getItem(k);" +
              "if(t!==\"light\"&&t!==\"dark\")t=matchMedia(\"(prefers-color-scheme: dark)\").matches?\"dark\":\"light\";" +
              "document.documentElement.dataset.theme=t;" +
              "var m=document.querySelector('meta[name=\"theme-color\"]');" +
              "if(m)m.setAttribute(\"content\",t===\"dark\"?\"#110826\":\"#f7f3ff\");" +
              "}catch(e){document.documentElement.dataset.theme=\"light\"}})()",
          }}
        />
        {/*
          Arms the hero entrance before first paint, plays it once, then takes
          itself apart. See the entrance block in app/globals.css for what each
          class does; components/Intro.tsx re-arms it on a route change.

          Inline and synchronous for the same reason as the theme script above:
          GSAP is imported at idle, so by the time it could set an offstage
          state the headline has already been painted in place, and animating
          `from` there reads as a flicker rather than an entrance.

          `go` waits on document.fonts.ready, with a 900ms ceiling, because the
          display font loads with `swap`: without the gate the words can rise
          in the fallback face and then reflow mid-animation. The run ends when
          no entrance keyframe has finished for 180ms, so retiming the sequence
          in CSS cannot strand an element offstage; the 7s cap covers a tab
          that stayed hidden throughout.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{if(matchMedia(\"(prefers-reduced-motion: reduce)\").matches)return;" +
              "var r=document.documentElement,ok={wordRise:1,copyIn:1,copyFlat:1,liftIn:1,pillIn:1,deviceIn:1,floatIn:1};" +
              "var tail=0,cap=0,boot=0,gone=0,on=0;r.classList.add(\"anim\");" +
              "function clean(){if(gone)return;gone=1;clearTimeout(tail);clearTimeout(cap);" +
              "r.removeEventListener(\"animationend\",end,true);r.classList.remove(\"anim\",\"go\")}" +
              "function end(e){if(!ok[e.animationName])return;clearTimeout(tail);tail=setTimeout(clean,180)}" +
              "function start(){if(on)return;on=1;clearTimeout(boot);r.addEventListener(\"animationend\",end,true);" +
              "cap=setTimeout(clean,7000);r.classList.add(\"go\")}" +
              "function arm(){boot=setTimeout(start,900);" +
              "if(document.fonts&&document.fonts.ready)document.fonts.ready.then(start,start);else start()}" +
              "if(document.readyState===\"loading\")document.addEventListener(\"DOMContentLoaded\",arm);else arm();" +
              "}catch(e){document.documentElement.classList.remove(\"anim\",\"go\")}})()",
          }}
        />
      </head>
      <body>
        <Loader />
        <a href="#main" className="sr">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <Motion />
        <Intro />
        <JsonLd data={[organisationSchema(), websiteSchema()]} />
      </body>
    </html>
  )
}
