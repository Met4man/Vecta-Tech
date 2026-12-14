import { ImageResponse } from "next/og"
import { LOGO_PATH } from "@/components/icons"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

/** The Vecta mark on the brand night tile, at the size iOS asks for. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#190B2E",
        }}
      >
        <svg width="118" height="67" viewBox="0 0 324 184" xmlns="http://www.w3.org/2000/svg">
          <path d={LOGO_PATH} fill="#8B4AE3" />
        </svg>
      </div>
    ),
    size,
  )
}
