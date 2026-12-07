import sharp from 'sharp'
import { readdir } from 'node:fs/promises'
import path from 'node:path'
const [dir, out, colsS = '5', hS = '240', filter = ''] = process.argv.slice(2)
const cols = +colsS, ch = +hS
const files = (await readdir(dir)).filter(f => f.endsWith('.png') && f.includes(filter)).sort()
const cells = []
for (const f of files) {
  const buf = await sharp(path.join(dir, f)).resize({ height: ch, fit: 'inside' }).flatten({ background: '#101010' }).toBuffer()
  const m = await sharp(buf).metadata()
  cells.push({ f, buf, w: m.width })
}
const colW = Array.from({ length: cols }, (_, c) => Math.max(1, ...cells.filter((_, i) => i % cols === c).map(c => c.w)))
const xAt = (c) => colW.slice(0, c).reduce((a, b) => a + b + 8, 0)
const W = colW.reduce((a, b) => a + b + 8, 0)
const rows = Math.ceil(cells.length / cols)
await sharp({ create: { width: W, height: rows * (ch + 26) + 8, channels: 3, background: '#101010' } })
  .composite(cells.map((c, i) => ({ input: c.buf, left: xAt(i % cols) + 4, top: Math.floor(i / cols) * (ch + 26) + 4 })))
  .png().toFile(out)
console.log(files.length, '->', out, `${W}x${rows * (ch + 26) + 8}`)
