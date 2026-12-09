// High-res head of the 3D me (from a Google Flow close-up, green screen removed), drawn over the body picture.
// Coordinates are pixels of the 1081 x 1455 original picture.
//   neutral.webp (AI-upscaled to 2x the clip)       : the head box HEAD (smile.webp: removed, see SMILE)
//   blink-n-0 … 3.webp (eyes closing)               : the eye strip EYES, drawn over the head
// A small clock decides, for any moment, how much he smiles and how far his eyes are closed.

export const HEAD = { x: 262, y: 30, w: 505.56, h: 590.3 }
export const EYES = { x: 405, y: 180, w: 229.7, h: 87.6 }
const BASE = '/images/head'
const BLINK_N = 4
const SMILE = false // the warped smile looked unnatural; he only blinks now

export function loadHead() {
  const load = (n) =>
    fetch(`${BASE}/${n}.webp`)
      .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(n))))
      .then((b) => createImageBitmap(b))
  return Promise.all([load('neutral'), SMILE ? load('smile') : null, ...Array.from({ length: BLINK_N }, (_, i) => load(`blink-n-${i}`))]).then(
    ([neutral, smile, ...blink]) => ({ neutral, smile, blink }),
  )
}

// Every ~4–6 s a blink; every ~10 s a slow closed-lip smile that holds, with a blink in the middle.
export function makeClock(seed = 0) {
  let nextBlink = 1.5 + seed
  let blinkAt = -10
  let smileAt = 4 + seed
  return (t) => {
    if (t > nextBlink) {
      blinkAt = t
      nextBlink = t + 4 + Math.random() * 2.5
    }
    if (t > smileAt + 10) smileAt = t + 3 + Math.random() * 3
    const st = t - smileAt
    const ease = (x) => x * x * (3 - 2 * x)
    const smile = st < 0 ? 0 : st < 0.8 ? ease(st / 0.8) : st < 3.4 ? 1 : st < 4.2 ? 1 - ease((st - 3.4) / 0.8) : 0
    if (st > 1.8 && st < 1.85 && t - blinkAt > 1) blinkAt = t // blink while smiling
    const bt = t - blinkAt // 0.07 s closing, 0.05 s closed, 0.1 s opening
    const blink = bt < 0 || bt > 0.22 ? 0 : bt < 0.07 ? bt / 0.07 : bt < 0.12 ? 1 : 1 - (bt - 0.12) / 0.1
    return { smile: SMILE ? smile : 0, blink }
  }
}

// s: canvas pixels per original pixel; ox, oy: where the original picture's (0, 0) is on the canvas
export function drawHead(ctx, head, { smile, blink }, s, ox = 0, oy = 0) {
  const hx = ox + HEAD.x * s
  const hy = oy + HEAD.y * s
  ctx.drawImage(head.neutral, hx, hy, HEAD.w * s, HEAD.h * s)
  if (smile > 0.01) {
    ctx.globalAlpha = smile
    ctx.drawImage(head.smile, hx, hy, HEAD.w * s, HEAD.h * s)
    ctx.globalAlpha = 1
  }
  if (blink > 0.05) {
    const i = Math.min(BLINK_N - 1, Math.round(blink * (BLINK_N - 1)))
    ctx.drawImage(head.blink[i], ox + EYES.x * s, oy + EYES.y * s, EYES.w * s, EYES.h * s)
  }
}
