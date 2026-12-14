import type { Metadata, Viewport } from "next"
import { Inter_Tight } from "next/font/google"
import "./globals.css"
import Loader from "@/components/Loader"
import Nav from "@/components/Nav"
import Footer from "@/components/Footer"
import Motion from "@/components/Motion"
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
      </head>
      <body>
        <Loader />
        <a href="#main" className="sr">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <Motion />
        <JsonLd data={[organisationSchema(), websiteSchema()]} />
      </body>
    </html>
  )
}
