// Each nonblank cell is exactly one printable ASCII character.
function plate(width, height, paint) {
  const cells = Array.from({ length: height }, () => Array(width).fill(null))
  const point = (x, y, mark, tone) => {
    x = Math.round(x)
    y = Math.round(y)
    if (x >= 0 && x < width && y >= 0 && y < height) {
      cells[y][x] = mark === ' ' ? null : { mark, tone }
    }
  }
  const write = (x, y, marks, tone) => {
    for (const [offset, mark] of [...marks].entries()) point(x + offset, y, mark, tone)
  }
  paint({ point, write, width, height })
  const rows = cells.map(row => {
    const runs = []
    row.forEach((cell, column) => {
      if (!cell) return
      const tail = runs[runs.length - 1]
      if (tail && tail.tone === cell.tone && tail.column + tail.text.length === column) {
        tail.text += cell.mark
      } else {
        runs.push({ column, text: cell.mark, tone: cell.tone })
      }
    })
    return runs
  })
  return { width, height, rows }
}

// Integer noise gives each still plate the same needle and snow pattern every visit.
function noise(x, y, seed = 0) {
  let value = Math.imul(x + seed + 37, 374761393) + Math.imul(y + 19, 668265263)
  value = Math.imul(value ^ (value >>> 13), 1274126177)
  return ((value ^ (value >>> 16)) >>> 0) / 4294967296
}

function sky(p, seed, density) {
  for (let y = 1; y < p.height - 4; y++) {
    for (let x = 1; x < p.width - 1; x++) {
      const n = noise(x, y, seed)
      if (n < density) p.point(x, y, n < density * 0.12 ? '+' : '.', n < density * 0.12 ? 'shine' : 'air')
    }
  }
}

function crossStar(p, x, y) {
  p.point(x, y - 2, "'", 'shine')
  p.write(x - 2, y - 1, '\\ | /', 'gold')
  p.write(x - 3, y, '--', 'gold')
  p.write(x - 1, y, '<*>', 'star')
  p.write(x + 2, y, '--', 'gold')
  p.write(x - 2, y + 1, '/ | \\', 'gold')
}

function hill(p, y, amplitude, offset, tone) {
  for (let x = 0; x < p.width; x++) {
    const slope = Math.sin(x / 10 + offset) * amplitude + Math.sin(x / 5.3 + offset) * 0.5
    const n = noise(x, y, 144)
    if (n < 0.7) p.point(x, y + slope, n < 0.33 ? '.' : n < 0.55 ? "'" : '-', tone)
    if (n < 0.15) p.point(x + 1, y + slope + 1.6, '.', tone)
  }
}

function sapling(p, x, base, size, tone = 'distant') {
  const rows = [
    ['^', '/|\\', '.-^-.', '/|\\', './|||\\.', '.-/|||\\-.', "'"],
    ['^', '/|\\', './|\\.', '.-^^^-.', ' /|||\\ ', '.-/|||\\-.', '.-/|^|^|\\-.', '||'],
    ['^', '/|\\', './|\\.', '.-^|^-.', './|^|\\.', '.-/|^|\\-.', '  /|||\\  ', './^/^|^\\^\\.', '.-/|/|||\\|\\-.', '||'],
  ][size]
  rows.forEach((s, i) => p.write(x - Math.floor(s.length / 2), base - rows.length + 1 + i, s, tone))
}

const heroTiers = [[0, 6, 6], [3, 9, 11], [8, 10, 16], [13, 11, 22], [19, 10, 27]]
const cardTiers = [[0, 5, 5], [3, 6, 9], [6, 7, 13], [10, 8, 18], [15, 7, 22]]

function spruce(p, cx, top, tiers, style) {
  const last = tiers[tiers.length - 1]
  const base = top + last[0] + last[1] - 1
  p.write(cx - 1, base, '/|\\', 'bark')
  p.write(cx - 1, base + 1, '||/', 'bark')
  p.write(cx - 1, base + 2, '|//', 'bark')
  p.write(cx - 3, base + 3, "._/|\\_.", 'bark')
  // Drawing from the lowest bough upward gives the branch tips a layered silhouette.
  for (let index = tiers.length - 1; index >= 0; index--) {
    const [offset, depth, radius] = tiers[index]
    for (let row = 0; row < depth; row++) {
      const t = row / (depth - 1)
      const extent = Math.max(0, Math.round(radius * (0.07 + 0.93 * t ** 1.28)))
      for (let x = -extent; x <= extent; x++) {
        const spread = Math.abs(x) / Math.max(extent, 1)
        const r = noise(x + cx, row + top, index * 31)
        const edge = Math.abs(x) >= extent - 1
        const lower = row === depth - 1
        const outward = x < 0 ? '/' : '\\'
        let tone = x < 0 ? 'leaf' : 'shadow'
        let glyph = outward
        if (lower) {
          tone = x < 0 ? 'rim' : 'leaf'
          glyph = Math.abs(x) % 4 === 0 ? 'v' : r < 0.52 ? "'" : ','
        } else if (edge) {
          glyph = extent > 3 && row > depth - 3 ? '.' : outward
          tone = x < 0 ? 'rim' : 'leaf'
        } else {
          const needles = style === 'digits' ? '010110101|/' : x < 0 ? "/|/v;/'" : "\\|v\\:\\'"
          glyph = needles[Math.floor(r * needles.length)]
          if (r > 0.95 || (r > 0.68 && spread < 0.25)) glyph = ' '
          if (r < 0.18) tone = 'deep'
          if (r > 0.64 && x < 0) tone = 'rim'
          if (style === 'festive' && row >= 2) {
            // Hanging swags rise at both tips, arching across the next darker bough.
            const swag = 0.64 * (depth - 1) + Math.sin((x / radius + 0.28) * 3.4) * 1.2 - Math.abs(x / radius) * 1.3
            if (Math.abs(row - swag) < 0.48 && Math.abs(x) < extent) {
              glyph = r < 0.26 ? '*' : r < 0.65 ? ':' : '.'
              tone = 'gold'
            }
          }
        }
        p.point(cx + x, top + offset + row, glyph, tone)
      }
    }
  }
}

function ornament(p, x, y, i) {
  p.point(x, y, ['o', '*', '@', 'O'][i % 4], i % 3 === 0 ? 'berry' : i % 3 === 1 ? 'star' : 'gold')
}

function parcel(p, x, y, size, tone) {
  p.write(x - 1, y - 2, '><', 'gold')
  if (size === 1) {
    p.write(x - 2, y - 1, '_|__', 'gold')
    p.write(x - 2, y, '[|_]', tone)
  } else {
    p.write(x - 3, y - 1, '__|___', 'gold')
    p.write(x - 3, y, '|_|__|', tone)
  }
}

function hero(p) {
  sky(p, 7, 0.024)
  hill(p, 33.5, 1.4, 0.7, 'mist')
  hill(p, 38, 1.15, 0.9, 'distant')
  hill(p, 41, 1.45, -0.3, 'mist')
  sapling(p, 8, 34, 0)
  sapling(p, 17, 36, 2, 'pine')
  sapling(p, 78, 35, 1)
  sapling(p, 86, 37, 2, 'pine')
  spruce(p, 48, 8, heroTiers, 'festive')
  crossStar(p, 48, 5)
  const baubles = [[-3, 5], [3, 7], [-5, 11], [5, 10], [0, 14], [-7, 16], [7, 15], [-12, 19], [10, 19], [-6, 21], [5, 23], [-13, 25], [14, 25], [-19, 27], [19, 27]]
  baubles.forEach(([x, y], i) => ornament(p, 48 + x, 8 + y, i))
  parcel(p, 55, 39, 0, 'berry')
  parcel(p, 60, 39, 1, 'gold')
}

function lisp(p) {
  sky(p, 15, 0.011)
  hill(p, 24, 1.5, 0.7, 'mist')
  hill(p, 28.5, 1.15, 0.9, 'distant')
  sapling(p, 7, 24, 0)
  sapling(p, 61, 25, 1)
  spruce(p, 35, 3, cardTiers, 'digits')
  p.write(34, 2, '-*-', 'star')
}

function love(p) {
  sky(p, 16, 0.024)
  hill(p, 27, 1.2, 0.5, 'mist')
  const cx = 36
  spruce(p, cx, 4, cardTiers, 'festive')
  p.write(cx - 2, 2, '\\ * /', 'star')
  p.write(cx - 2, 3, '-<*>-', 'gold')
  const bulbs = [[-2, 5], [2, 6], [-5, 9], [3, 9], [-7, 12], [6, 12], [-8, 15], [9, 15], [-4, 17], [12, 19], [-13, 19], [8, 20]]
  bulbs.forEach(([x, y], i) => ornament(p, cx + x, 4 + y, i))
  ;[[12, 27], [18, 28], [23, 27], [48, 27], [53, 28], [59, 27], [64, 28]].forEach(([x, y], i) => parcel(p, x, y, i % 2, i % 2 ? 'berry' : 'gold'))
}

function orbit(p) {
  sky(p, 80, 0.018)
  const cx = 36
  // Depth decides which side of each helix catches the light.
  function helix(t, shift, tone, fine) {
    const angle = t * Math.PI * 10 + shift
    const radius = 1 + 20 * t
    const z = Math.sin(angle)
    const x = cx + Math.cos(angle) * radius
    const y = 4 + t * 20 + z * (0.45 + t * 1.9)
    const facing = z > 0
    const char = fine ? '.' : facing ? z > 0.7 ? '=' : '+' : ':'
    p.point(x, y, char, facing ? tone : 'deep')
  }
  for (let i = 0; i <= 820; i++) helix(i / 820, Math.PI, 'shadow', true)
  for (let i = 0; i <= 820; i++) helix(i / 820, 0, 'rim', false)
  // Small points of light orbiting around the helix.
  for (const [x,y] of [[14,9],[49,5],[17,19],[57,18],[45,13],[25,10]]) p.point(x,y,'+', 'gold')
  p.write(cx - 2, 2, '- * -', 'star')
  p.write(cx - 1, 26, '|||', 'leaf')
  p.write(cx - 3, 27, '.__|__.', 'deep')
}

function melody(p) {
  sky(p, 9, 0.012)
  const cx = 35
  const tiers = [[0, 4, 4], [2, 6, 8], [5, 7, 12], [9, 8, 17], [14, 7, 21]]
  spruce(p, cx, 4, tiers, 'festive')
  p.write(cx - 2, 2, '. * .', 'gold')
  p.write(cx - 1, 3, '-*-', 'star')
  for (const [x, y] of [[-3, 8], [4, 11], [-7, 15], [7, 17], [-9, 20], [13, 22]]) {
    p.point(cx + x, y, 'o', 'gold')
  }
  // The bottom band reads as stereo levels with a peak indicator on each column.
  for (let i = 0; i < 24; i++) {
    const x = 2 + i * 2.9
    const centerGap = Math.abs(x - cx) < 5
    const height = centerGap ? 1 : Math.round(1 + 4 * (0.5 + 0.5 * Math.sin(i * 1.4)) * Math.abs(Math.sin(i * 0.62 - 0.6)))
    for (let step = 0; step < height; step++) {
      const tone = step === height - 1 ? 'gold' : step <= 1 ? 'distant' : 'leaf'
      p.write(Math.round(x), 29 - step, step === height - 1 ? '--' : '==', tone)
    }
  }
  for (const [x,y] of [[10, 13], [57, 11]]) {
    p.write(x, y, '.--.', 'distant')
    p.write(x, y + 1, '|  |', 'distant')
    p.write(x - 1, y + 2, 'o  o', 'gold')
  }
}

export const scenes = {
  hero: plate(96, 44, hero),
  lisp: plate(72, 31, lisp),
  love: plate(72, 31, love),
  orbit: plate(72, 31, orbit),
  melody: plate(72, 31, melody),
}
