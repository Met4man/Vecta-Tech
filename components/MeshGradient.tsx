"use client"

import { useEffect, useRef, useState } from "react"

/**
 * Fluid folded-glow gradient with film grain.
 *
 * A port of the supplied SwiftUI/Metal `meshGradient` shader (MeshGradient.metal)
 * to WebGL, keeping the same maths: the UV field is warped by two sine passes,
 * a soft band is lit near the right edge, and animated grain is laid over it.
 * The glow colour is the site's violet rather than the original #9640C4.
 *
 * Costs nothing until it is scrolled into view, and nothing while it is out of
 * view again. Under prefers-reduced-motion it draws one still frame, matching
 * the Swift version, which pauses its timeline.
 */

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`

const FRAG = `
precision mediump float;
uniform float uTime;
uniform vec2  uSize;
uniform vec3  uGlow;
uniform vec3  uBase;
uniform float uSpeed;
uniform float uWaveWidth;
uniform float uDistortion;
uniform float uGrain;

float rnd(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453123);
}

void main() {
  // SwiftUI's origin is top-left; WebGL's is bottom-left.
  vec2 position = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y);

  float safeHeight = max(uSize.y, 1.0);
  vec2 uv = position / safeHeight;
  float t = uTime * 0.3 * uSpeed;

  vec2 warped = uv;
  warped.y += sin(uv.x * 5.0 - t) * 0.15 * uDistortion;
  warped.x += (
      sin(warped.y * 4.0 + t * 1.2) * 0.12
    + cos(warped.y * 2.5 - t * 0.9) * 0.08
  ) * uDistortion;

  float distanceToCurve = abs(warped.x - (uSize.x / safeHeight * 0.9));
  float glow = 1.0 - smoothstep(0.0, uWaveWidth * 1.35, distanceToCurve);
  glow *= sin(warped.y * 12.0 - t * 2.0) * 0.1 + 0.9;
  glow = clamp(glow, 0.0, 1.0);

  float baseLuminance = dot(uBase, vec3(0.2126, 0.7152, 0.0722));
  float adaptiveGlow = baseLuminance > 0.5
    ? min(1.0, pow(glow, 0.65) * 1.05)
    : min(1.0, pow(glow, 0.65) * 1.2);

  vec3 color = mix(uBase, uGlow, adaptiveGlow);

  float noise = rnd(position + vec2(uTime * uSpeed * 50.0, -uTime * uSpeed * 50.0));
  float grainDirection = baseLuminance > 0.5 ? -1.0 : 1.0;
  color = clamp(color + vec3(noise * uGrain * 0.36 * grainDirection), 0.0, 1.0);

  gl_FragColor = vec4(color, 1.0);
}
`

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "")
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type)
  if (!sh) return null
  gl.shaderSource(sh, src)
  gl.compileShader(sh)
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh)
    return null
  }
  return sh
}

/**
 * Resolves a colour that may be a literal ("#8B4AE3") or a CSS custom property
 * ("--violet"). Custom properties let the gradient follow the active theme:
 * getComputedStyle returns whatever the cascade currently says.
 */
function resolveColour(el: Element, value: string): [number, number, number] {
  let v = value.trim()
  // Follow indirection: --mesh-glow may itself be defined as var(--lilac),
  // and some browsers hand back the unsubstituted token sequence.
  for (let hop = 0; hop < 4; hop++) {
    const name = v.startsWith("--") ? v : v.startsWith("var(") ? v.slice(4, v.indexOf(")")).trim() : null
    if (!name) break
    v = getComputedStyle(el).getPropertyValue(name).trim()
  }
  if (v.startsWith("#")) return hexToRgb(v)
  const m = v.match(/-?[d.]+/g)
  if (m && m.length >= 3) return [Number(m[0]) / 255, Number(m[1]) / 255, Number(m[2]) / 255]
  return [0, 0, 0]
}

export default function MeshGradient({
  glowColor = "#8B4AE3",
  baseColor = "#190B2E",
  speed = 1,
  waveWidth = 0.2,
  distortion = 1,
  grain = 0.12,
  className = "",
}: {
  glowColor?: string
  baseColor?: string
  speed?: number
  waveWidth?: number
  distortion?: number
  grain?: number
  className?: string
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  // Bumped whenever <html data-theme> changes, which re-runs the effect below
  // so the shader picks up the new theme colours.
  const [themeTick, setThemeTick] = useState(0)

  useEffect(() => {
    const root = document.documentElement
    const mo = new MutationObserver(() => setThemeTick((n) => n + 1))
    mo.observe(root, { attributes: true, attributeFilter: ["data-theme"] })
    return () => mo.disconnect()
  }, [])

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return

    const gl =
      (canvas.getContext("webgl", { antialias: false, alpha: false, depth: false }) as WebGLRenderingContext | null) ||
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null)
    // No WebGL: the section keeps its flat background, which is a fine result.
    if (!gl || gl.isContextLost()) return

    const vs = compile(gl, gl.VERTEX_SHADER, VERT)
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG)
    const prog = vs && fs ? gl.createProgram() : null
    if (!vs || !fs || !prog) return
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(prog, "aPos")
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const u = (n: string) => gl.getUniformLocation(prog, n)
    const uTime = u("uTime")
    const uSize = u("uSize")
    gl.uniform3fv(u("uGlow"), resolveColour(canvas, glowColor))
    gl.uniform3fv(u("uBase"), resolveColour(canvas, baseColor))
    gl.uniform1f(u("uSpeed"), Math.min(Math.max(speed, 0.25), 3))
    gl.uniform1f(u("uWaveWidth"), Math.min(Math.max(waveWidth, 0.1), 0.5))
    gl.uniform1f(u("uDistortion"), Math.min(Math.max(distortion, 0), 2))
    gl.uniform1f(u("uGrain"), Math.min(Math.max(grain, 0), 0.25))

    // Grain hides resolution, so there is no reason to pay for a full DPR buffer.
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    let w = 0
    let h = 0
    const resize = () => {
      const r = canvas.getBoundingClientRect()
      const nw = Math.max(1, Math.round(r.width * dpr))
      const nh = Math.max(1, Math.round(r.height * dpr))
      if (nw === w && nh === h) return
      w = nw
      h = nh
      canvas.width = w
      canvas.height = h
      gl.viewport(0, 0, w, h)
      gl.uniform2f(uSize, w, h)
    }

    const draw = (seconds: number) => {
      resize()
      gl.uniform1f(uTime, seconds)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    let raf = 0
    let start = 0
    let running = false

    const loop = (now: number) => {
      if (!start) start = now
      draw((now - start) / 1000)
      raf = requestAnimationFrame(loop)
    }

    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
      raf = 0
    }

    const play = () => {
      if (running) return
      if (reduced.matches) {
        // One still frame, far enough along the curve to look composed.
        draw(2.4)
        return
      }
      running = true
      raf = requestAnimationFrame(loop)
    }

    // Only run while the canvas is actually on screen.
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? play() : stop()),
      { rootMargin: "120px" },
    )
    io.observe(canvas)

    const onMotionChange = () => {
      stop()
      start = 0
      play()
    }
    reduced.addEventListener?.("change", onMotionChange)

    const ro = new ResizeObserver(() => {
      if (reduced.matches) draw(2.4)
    })
    ro.observe(canvas)

    const onVisibility = () => (document.hidden ? stop() : play())
    document.addEventListener("visibilitychange", onVisibility)

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
      reduced.removeEventListener?.("change", onMotionChange)
      gl.deleteProgram(prog)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      gl.deleteBuffer(buf)
      // The context is deliberately left alive: a canvas can only ever hand out
      // one, and StrictMode remounts this effect. GPU memory is released when
      // the canvas itself leaves the DOM.
    }
  }, [glowColor, baseColor, speed, waveWidth, distortion, grain, themeTick])

  return <canvas ref={ref} className={"mesh " + className} aria-hidden="true" />
}
