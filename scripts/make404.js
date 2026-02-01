import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const dist = resolve(process.cwd(), 'dist')
const indexPath = resolve(dist, 'index.html')
const fallbackPath = resolve(dist, '404.html')

try {
  const html = readFileSync(indexPath, 'utf8')
  writeFileSync(fallbackPath, html)
  console.log('Created SPA fallback:', fallbackPath)
} catch (e) {
  console.error('Failed to create 404.html fallback', e)
  process.exitCode = 1
}