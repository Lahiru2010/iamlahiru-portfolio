'use client'

import { useEffect, useRef } from 'react'

// The hero character, alive: a WebGL warp of the still image that lets him glance around and smile.
// The shader moves small soft regions of the picture (face, irises, mouth corners, cheeks, lower lids) by a
// few pixels; three numbers drive it: look (left/right), lookY (up/down) and smile. He follows the cursor
// over the hero and otherwise runs a small idle routine. Falls back to the plain <img> without WebGL or with
// reduced motion.

export const FACE_SRC = '/images/lahiru-hero-3d.webp'
// the same picture at twice the size (AI-upscaled), used where he is shown large
export const FACE_SRC_2X = '/images/lahiru-hero-3d@2x.webp'
export const FACE_W = 1081
export const FACE_H = 1455
// face anchor (fractions of the image), used to aim the gaze at the cursor
const FACE_X = 515 / FACE_W
const FACE_Y = 255 / FACE_H

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = vec2(aPos.x * .5 + .5, .5 - aPos.y * .5);
  gl_Position = vec4(aPos, 0., 1.);
}`

// Coordinates are image pixels of the 1081×1455 source.
const FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uSize;
uniform float uLook;
uniform float uLookY;
uniform float uSmile;
uniform float uBreath;

float g(vec2 p, vec2 c, vec2 s) {
  vec2 d = (p - c) / s;
  return exp(-.5 * dot(d, d));
}

void main() {
  vec2 p = vUv * uSize;
  vec2 d = vec2(0.);

  // head turn: the whole head drifts a little, the middle of the face more (reads as a turn, not a slide)
  float head = g(p, vec2(515., 230.), vec2(150., 170.));
  float face = g(p, vec2(515., 255.), vec2(70., 85.));
  d += vec2(uLook * 6., uLookY * 3.) * head + vec2(uLook * 12., uLookY * 6.) * face;

  // irises follow further than the face
  float eL = g(p, vec2(466., 220.), vec2(12., 11.));
  float eR = g(p, vec2(565., 220.), vec2(12., 11.));
  d += vec2(uLook * 9., uLookY * 4.5) * (eL + eR);

  // smile: corners up and out, cheeks lift, lower lids squint a touch
  float cL = g(p, vec2(473., 320.), vec2(10., 9.));
  float cR = g(p, vec2(556., 320.), vec2(10., 9.));
  d += uSmile * (vec2(-6., -8.) * cL + vec2(6., -8.) * cR);
  float chL = g(p, vec2(455., 296.), vec2(22., 18.));
  float chR = g(p, vec2(574., 296.), vec2(22., 18.));
  d.y -= uSmile * 4. * (chL + chR);
  d.y -= uSmile * 3. * (g(p, vec2(466., 238.), vec2(14., 7.)) + g(p, vec2(565., 238.), vec2(14., 7.)));
  d.y += uSmile * 1.4 * g(p, vec2(515., 326.), vec2(14., 6.));

  // breathing: chest and shoulders rise a hair
  float chest = g(p, vec2(540., 620.), vec2(360., 260.));
  d.y -= uBreath * 3. * chest;

  gl_FragColor = texture2D(uTex, clamp((p - d) / uSize, 0., 1.));
}`

// idle routine: [look, lookY, smile, seconds to get there and hold]
const ROUTINE = [
  [0, 0, 0.15, 2.2],
  [-0.9, -0.15, 0.1, 1.8],
  [-0.9, 0.1, 0.25, 1.0],
  [0.85, -0.1, 0.1, 2.0],
  [0.3, 0.05, 0.4, 1.0],
  [0, 0, 1, 2.6],
  [0, 0, 0.55, 1.2],
  [0.6, -0.35, 0.3, 1.8],
  [-0.4, 0.2, 0.2, 1.6],
]

function compile(gl, type, src) {
  const s = gl.createShader(type)
  gl.shaderSource(s, src)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader')
  return s
}

export default function FaceCanvas({ alt, coreRef, gazeRef, className = 'ho-photo', hd = false, maxScale = 1 }) {
  // hd: load the 2x picture; maxScale: how much bigger than its box the element may be drawn (CSS scale),
  // so the canvas keeps enough pixels to stay sharp at that size
  const src = hd ? FACE_SRC_2X : FACE_SRC
  const texH = hd ? FACE_H * 2 : FACE_H
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return undefined
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false })
    if (!gl) return undefined

    let prog
    try {
      prog = gl.createProgram()
      gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT))
      gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG))
      gl.linkProgram(prog)
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return undefined
    } catch {
      return undefined
    }
    gl.useProgram(prog)
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(prog, 'aPos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)
    const u = (n) => gl.getUniformLocation(prog, n)
    const uLook = u('uLook')
    const uLookY = u('uLookY')
    const uSmile = u('uSmile')
    const uBreath = u('uBreath')
    gl.uniform2f(u('uSize'), FACE_W, FACE_H)

    let raf = 0
    let ready = false
    let visible = true
    let dead = false
    const state = { look: 0, lookY: 0, smile: 0.15 }
    let step = 0
    let stepStart = performance.now()
    let last = performance.now()
    let pointer = null // { look, lookY, over }
    let lastPointer = -Infinity

    const size = () => {
      // the source is 1455px tall: a bigger backing store only costs memory
      // enough pixels for the largest size it is drawn at, but no more than the picture has
      const want = Math.min(2, window.devicePixelRatio || 1) * maxScale
      const dpr = Math.min(want, (texH * 1.1) / Math.max(1, wrap.clientHeight))
      const w = Math.round(wrap.clientWidth * dpr)
      const h = Math.round(wrap.clientHeight * dpr)
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        gl.viewport(0, 0, w, h)
      }
    }

    const draw = (t) => {
      gl.uniform1f(uLook, state.look)
      gl.uniform1f(uLookY, state.lookY)
      gl.uniform1f(uSmile, state.smile)
      gl.uniform1f(uBreath, (Math.sin(t / 1000 * 1.6) + 1) / 2)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }

    const tick = (now) => {
      if (!visible || dead) {
        raf = 0
        return
      }
      raf = requestAnimationFrame(tick)
      const dt = Math.min(64, now - last)
      last = now

      let tgt
      const gaze = gazeRef?.current
      if (gaze) {
        tgt = [gaze.look, gaze.lookY, gaze.smile] // a scene tells him where to look
        stepStart = now
      } else if (pointer && now - lastPointer < 2500) {
        tgt = [pointer.look, pointer.lookY, pointer.over ? 0.9 : 0.25]
        stepStart = now
      } else {
        const [, , , dur] = ROUTINE[step]
        if (now - stepStart > dur * 1000) {
          step = (step + 1) % ROUTINE.length
          stepStart = now
        }
        tgt = ROUTINE[step]
      }
      let smileT = tgt[2]
      if (coreRef?.current) smileT = 1 // "one person, everything around it": he is pleased about it
      const k = 1 - Math.exp(-dt / 230)
      const ks = 1 - Math.exp(-dt / 320)
      state.look += (tgt[0] - state.look) * k
      state.lookY += (tgt[1] - state.lookY) * k
      state.smile += (smileT - state.smile) * ks
      draw(now)
    }

    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      const r = wrap.getBoundingClientRect()
      const fx = r.left + r.width * FACE_X
      const fy = r.top + r.height * FACE_Y
      const look = Math.max(-1, Math.min(1, (e.clientX - fx) / (r.width * 0.9)))
      const lookY = Math.max(-0.7, Math.min(0.7, (e.clientY - fy) / 500))
      const over = e.clientX > r.left + r.width * 0.25 && e.clientX < r.right - r.width * 0.25 && e.clientY > r.top && e.clientY < r.bottom
      pointer = { look, lookY, over }
      lastPointer = performance.now()
    }

    const img = new Image()
    img.decoding = 'async'
    img.onload = () => {
      if (dead) return
      const tex = gl.createTexture()
      gl.bindTexture(gl.TEXTURE_2D, tex)
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      ready = true
      size()
      draw(performance.now())
      wrap.classList.add('is-live')
      raf = requestAnimationFrame(tick)
    }
    img.src = src

    const ro = new ResizeObserver(() => {
      if (!ready) return
      size()
      draw(performance.now())
    })
    ro.observe(wrap)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && ready && !raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    })
    io.observe(wrap)
    window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      dead = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      wrap.classList.remove('is-live')
    }
  }, [coreRef, gazeRef, src, texH, maxScale])

  return (
    <div className={className} ref={wrapRef}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={FACE_W} height={FACE_H} fetchPriority="high" />
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  )
}
