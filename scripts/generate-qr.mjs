import { mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import jsQR from 'jsqr'
import QRCode from 'qrcode'
import sharp from 'sharp'

/**
 * Print QR codes for the book. Run with: npm run qr
 * Plain black modules on white, error correction Q, 1024 x 1024 px.
 * Every module is a whole number of pixels, so edges stay sharp.
 * The script decodes each file again and fails if the URL does not match.
 */
const SIZE = 1024
const QUIET_MODULES = 4

const codes = [
  { file: 'public/qr/from-book-en.png', url: 'https://albertcito.com/from-book' },
  { file: 'public/qr/from-book-es.png', url: 'https://albertcito.com/es/from-book' },
  { file: 'public/qr/grown-library.png', url: 'https://albertcito.com/grown/library' },
  { file: 'public/qr/grown-from-library.png', url: 'https://albertcito.com/grown/from-library' },
  { file: 'public/qr/grown-from-discussion.png', url: 'https://albertcito.com/grown/from-discussion' },
  { file: 'public/qr/grown-from-discussion-es.png', url: 'https://albertcito.com/es/grown/from-discussion' }
]

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

function layout(modules) {
  const total = modules + QUIET_MODULES * 2
  let scale = Math.floor(SIZE / total)
  while ((SIZE - total * scale) % 2 !== 0) {
    scale -= 1
  }

  return { scale, offset: (SIZE - modules * scale) / 2 }
}

function render(url) {
  const qr = QRCode.create(url, { errorCorrectionLevel: 'Q' })
  const modules = qr.modules.size
  const { scale, offset } = layout(modules)
  const pixels = Buffer.alloc(SIZE * SIZE * 3, 255)

  for (let row = 0; row < modules; row++) {
    for (let col = 0; col < modules; col++) {
      if (!qr.modules.get(row, col)) {
        continue
      }

      for (let y = 0; y < scale; y++) {
        const start = ((offset + row * scale + y) * SIZE + offset + col * scale) * 3
        pixels.fill(0, start, start + scale * 3)
      }
    }
  }

  return { pixels, version: qr.version, modules, scale, offset }
}

async function verify(path, url, expected) {
  const { data, info } = await sharp(path).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const problems = []

  if (info.width !== SIZE || info.height !== SIZE) {
    problems.push(`size is ${info.width}x${info.height}`)
  }

  let minX = SIZE
  let minY = SIZE
  let maxX = -1
  let maxY = -1
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const i = (y * info.width + x) * 4
      const value = data[i]
      if (value !== 0 && value !== 255) {
        problems.push('has a pixel that is not pure black or white')
        y = info.height
        break
      }
      if (value === 0) {
        minX = Math.min(minX, x)
        minY = Math.min(minY, y)
        maxX = Math.max(maxX, x)
        maxY = Math.max(maxY, y)
      }
    }
  }

  const quiet = QUIET_MODULES * expected.scale
  const margins = [minX, minY, SIZE - 1 - maxX, SIZE - 1 - maxY]
  if (Math.min(...margins) < quiet) {
    problems.push(`quiet zone is ${Math.min(...margins)}px, needs ${quiet}px`)
  }

  const decoded = jsQR(new Uint8ClampedArray(data), info.width, info.height, { inversionAttempts: 'dontInvert' })
  const text = decoded ? decoded.data : null
  if (text !== url) {
    problems.push(`decoded ${JSON.stringify(text)}`)
  }

  return { text, margin: Math.min(...margins), problems }
}

let failed = false
for (const { file, url } of codes) {
  const path = resolve(root, file)
  const rendered = render(url)
  await mkdir(dirname(path), { recursive: true })
  await sharp(rendered.pixels, { raw: { width: SIZE, height: SIZE, channels: 3 } })
    .png({ compressionLevel: 9 })
    .toFile(path)

  const result = await verify(path, url, rendered)
  const status = result.problems.length === 0 ? 'OK' : 'FAIL'
  console.log(`${status}  ${file}  v${rendered.version} ${rendered.modules}x${rendered.modules} modules, ${rendered.scale}px each, quiet zone ${result.margin}px`)
  console.log(`      encodes: ${url}`)
  console.log(`      decoded: ${result.text}`)
  for (const problem of result.problems) {
    console.log(`      problem: ${problem}`)
    failed = true
  }
}

if (failed) {
  process.exit(1)
}
