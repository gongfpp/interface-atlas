import sharp from 'sharp'
import { readdir, mkdir } from 'node:fs/promises'
import path from 'node:path'
const [dir, out, colsS = "3", wS = "480"] = process.argv.slice(2)
const cols = Number(colsS), w = Number(wS)
const files = (await readdir(dir)).filter(f => f.endsWith('.png')).sort()
const cells = []
for (const f of files) {
  const buf = await sharp(path.join(dir, f)).resize({ width: w }).toBuffer()
  const meta = await sharp(buf).metadata()
  cells.push({ f, buf, h: meta.height })
}
const rows = Math.ceil(cells.length / +cols)
const rowH = Math.max(...cells.map(c => c.h))
await sharp({ create: { width: w * +cols, height: rowH * rows, channels: 3, background: '#111' } })
  .composite(cells.map((c, i) => ({ input: c.buf, left: (i % +cols) * w, top: Math.floor(i / +cols) * rowH })))
  .png().toFile(out)
console.log(files.length, 'cells ->', out, `${w * +cols}x${rowH * rows}`)
