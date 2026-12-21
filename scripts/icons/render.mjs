import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import sharp from 'sharp'

if (process.argv.includes('--help') || process.argv.includes('-h')) {
  process.stdout.write(`pnpm icons — renders the home-screen icons (apple-touch-icon,
192, 512 and the maskable 512) from public/favicon.svg and
scripts/icons/maskable.svg into public/icons/. Run it after changing either SVG.

Usage: pnpm icons [-h, --help]

Overwrites the PNGs in public/icons/. Exits 0 once rendered, 1 on a missing or
unreadable source.
`)
  process.exit(0)
}

const root = fileURLToPath(new URL('../../', import.meta.url))

const ICONS = [
  { output: 'apple-touch-icon.png', size: 180, source: 'public/favicon.svg' },
  { output: 'icon-192.png', size: 192, source: 'public/favicon.svg' },
  { output: 'icon-512.png', size: 512, source: 'public/favicon.svg' },
  {
    output: 'icon-maskable-512.png',
    size: 512,
    source: 'scripts/icons/maskable.svg'
  }
]

for (const { output, size, source } of ICONS) {
  const svg = readFileSync(`${root}${source}`, 'utf8').replace(
    '<svg ',
    `<svg width="${size}" height="${size}" `
  )
  await sharp(Buffer.from(svg))
    .removeAlpha()
    .png()
    .toFile(`${root}public/icons/${output}`)
  process.stdout.write(`icons: ${output} (${size}px) from ${source}\n`)
}
