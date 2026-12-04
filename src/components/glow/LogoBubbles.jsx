// The "L" logo with its bubbles breaking away from the blob.
// The blob is an image; each loose bubble of the logo is a circle that pops out of its
// place, drifts outward and fades, then starts again. A few extra bubbles escape from the
// blob's edge. Positions are in % of the logo box (from the original artwork).

const BLOB = { x: 60, y: 62 } // rough centre of the blob, bubbles drift away from it

// x, y: centre in % of width / height · r: radius in % of width · c: colour from the artwork
const BUBBLES = [
  { x: 19.95, y: 2.69, r: 2.3, c: '#7671f2' },
  { x: 43.54, y: 7.78, r: 2.29, c: '#5d8aee' },
  { x: 54.64, y: 15.81, r: 3.7, c: '#5196ec' },
  { x: 38.56, y: 15.99, r: 2.27, c: '#6285ef' },
  { x: 12.52, y: 17.94, r: 2.33, c: '#7e69f4' },
  { x: 19.73, y: 28.06, r: 3.69, c: '#7671f2' },
  { x: 43.74, y: 30.16, r: 5.47, c: '#5d8aee' },
  { x: 6.44, y: 30.15, r: 2.3, c: '#8463f5' },
  { x: 4.31, y: 44.06, r: 3.75, c: '#8661f5' },
  { x: 17.98, y: 51.28, r: 5.42, c: '#786ff3' },
]

// extra bubbles that leave from the blob's upper-left edge
const ESCAPES = [
  { x: 30, y: 44, r: 1.8, c: '#7671f2' },
  { x: 26, y: 60, r: 1.4, c: '#7a6cf3' },
  { x: 40, y: 38, r: 1.6, c: '#6b7cf0' },
  { x: 55, y: 34, r: 1.3, c: '#5a8cee' },
  { x: 24, y: 74, r: 1.5, c: '#7d6af4' },
  { x: 34, y: 50, r: 1.2, c: '#7473f2' },
]

function bubbleStyle(b, i, far) {
  const k = far ? 1.6 : 0.55
  return {
    left: `${b.x}%`,
    top: `${b.y}%`,
    width: `${b.r * 2}%`,
    background: `radial-gradient(circle at 35% 30%, #ffffff66, ${b.c} 45%)`,
    '--dx': ((b.x - BLOB.x) * k).toFixed(1),
    '--dy': ((b.y - BLOB.y) * k * 0.9).toFixed(1),
    '--dur': `${(far ? 6 : 5) + (i % 4) * 0.9}s`,
    animationDelay: `-${((i * 1.37) % 5).toFixed(2)}s`,
  }
}

export default function LogoBubbles({ className = '' }) {
  return (
    <div className={`lb ${className}`} role="img" aria-label="Lahiru Chathuranga logo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="lb-blob" src="/images/logo-blob.png" alt="" width={560} height={636} />
      {BUBBLES.map((b, i) => (
        <span key={`b${i}`} className="lb-b" style={bubbleStyle(b, i, false)} />
      ))}
      {ESCAPES.map((b, i) => (
        <span key={`e${i}`} className="lb-b lb-b--escape" style={bubbleStyle(b, i + 3, true)} />
      ))}
    </div>
  )
}
