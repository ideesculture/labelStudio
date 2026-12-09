// Deterministic, plausible-looking barcode and QR patterns derived from a value.
// They are visual simulations only (not standards-compliant encodings).

function hash(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function rng(seed) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Six alternating bar/space widths (1..4 modules) summing to 11, like a Code 128 symbol
function symbol(rand) {
  for (;;) {
    const w = Array.from({ length: 6 }, () => 1 + Math.floor(rand() * 4))
    const sum = w.reduce((a, b) => a + b, 0)
    if (sum === 11) return w
  }
}

const cache = new Map()

// Returns { modules, path } where path is an SVG path in a modules × 100 viewBox
export function barcodePattern(value) {
  const v = String(value ?? '')
  const key = 'b:' + v
  if (cache.has(key)) return cache.get(key)
  const seq = [[2, 1, 1, 2, 1, 4]] // start symbol
  for (let i = 0; i < v.length; i++) {
    seq.push(symbol(rng(hash(v[i] + ':' + i) ^ v.charCodeAt(i))))
  }
  seq.push(symbol(rng(hash(v)))) // check symbol
  seq.push([2, 3, 3, 1, 1, 1, 2]) // stop symbol
  const quiet = 6
  let x = quiet
  let d = ''
  for (const s of seq) {
    s.forEach((w, i) => {
      if (i % 2 === 0) d += `M${x} 0h${w}v100h-${w}z`
      x += w
    })
  }
  const res = { modules: x + quiet, path: d }
  cache.set(key, res)
  return res
}

// Returns { size, path } for a 25 × 25 module matrix (+ quiet zone) in a size × size viewBox
export function qrPattern(value) {
  const v = String(value ?? '')
  const key = 'q:' + v
  if (cache.has(key)) return cache.get(key)
  const N = 25
  const q = 2
  const m = Array.from({ length: N }, () => Array(N).fill(null))
  const finder = (r0, c0) => {
    for (let r = -1; r <= 7; r++)
      for (let c = -1; c <= 7; c++) {
        const rr = r0 + r, cc = c0 + c
        if (rr < 0 || cc < 0 || rr >= N || cc >= N) continue
        const ring = Math.max(Math.abs(r - 3), Math.abs(c - 3))
        m[rr][cc] = r >= 0 && r <= 6 && c >= 0 && c <= 6 && ring !== 2 && ring !== 4 ? 1 : 0
      }
  }
  finder(0, 0)
  finder(0, N - 7)
  finder(N - 7, 0)
  // alignment pattern
  for (let r = -2; r <= 2; r++)
    for (let c = -2; c <= 2; c++) {
      const ring = Math.max(Math.abs(r), Math.abs(c))
      m[18 + r][18 + c] = ring === 1 ? 0 : 1
    }
  // timing patterns
  for (let i = 8; i < N - 8; i++) {
    if (m[6][i] === null) m[6][i] = i % 2 === 0 ? 1 : 0
    if (m[i][6] === null) m[i][6] = i % 2 === 0 ? 1 : 0
  }
  const rand = rng(hash(v) || 1)
  let d = ''
  for (let r = 0; r < N; r++)
    for (let c = 0; c < N; c++) {
      const on = m[r][c] === null ? rand() < 0.48 : m[r][c] === 1
      if (on) d += `M${c + q} ${r + q}h1v1h-1z`
    }
  const res = { size: N + q * 2, path: d }
  cache.set(key, res)
  return res
}
