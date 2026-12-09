// Inject server-rendered markup into dist/index.html so non-JS fetchers see the content.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const { render } = await import(pathToFileURL(resolve('dist-ssr/entry-prerender.js')).href)
const html = render()
const file = 'dist/index.html'
const page = readFileSync(file, 'utf8')
if (!page.includes('<div id="root"></div>')) throw new Error('root div not found')
writeFileSync(file, page.replace('<div id="root"></div>', `<div id="root">${html}</div>`))
rmSync('dist-ssr', { recursive: true, force: true })
console.log(`prerendered ${html.length} chars`)
