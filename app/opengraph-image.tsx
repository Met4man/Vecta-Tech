import { ImageResponse } from "next/og"
import { site } from "@/lib/site"
import { LOGO_PATH } from "@/components/icons"

export const alt = `${site.brand}  -  ${site.tagline}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

/** Drawn at build time from the brand colours  -  no raster asset to keep in sync. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(135deg, #190B2E 0%, #4A1D78 100%)",
          color: "#F0E8FF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="92" height="52" viewBox="0 0 324 184" xmlns="http://www.w3.org/2000/svg">
            <path d={LOGO_PATH} fill="#C2A4F4" />
          </svg>
          <div style={{ fontSize: 38, fontWeight: 600, letterSpacing: -1 }}>{site.brand}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: -3, maxWidth: 940, display: "flex" }}>
            Software that runs your business.
          </div>
          <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: -3, color: "#C2A4F4", display: "flex" }}>
            Security that keeps it running.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#B9A6D6" }}>
          <span>{site.location}</span>
          <span>Build + protect</span>
        </div>
      </div>
    ),
    size,
  )
}
