// Puts the server-rendered <App /> into dist/index.html. Any throw here fails `npm run build`.
import { readFileSync, writeFileSync } from 'node:fs'
import { render } from '../node_modules/.prerender/entry-server.js'

const file = new URL('../dist/index.html', import.meta.url)
const placeholder = '<div id="root"></div>'
const template = readFileSync(file, 'utf8')
// React adds a preload link per <img>, which would fetch every below-the-fold screenshot early.
const html = render().replace(/<link rel="preload" as="image"[^>]*>/g, '')

if (!html.trim()) throw new Error('prerender: <App /> rendered nothing, #root would be empty')
if (!template.includes(placeholder)) throw new Error(`prerender: ${placeholder} not found in dist/index.html`)

// Function replacement so "$" in the content is not treated as a replace pattern.
writeFileSync(file, template.replace(placeholder, () => `<div id="root">${html}</div>`))
console.log(`prerender: wrote ${html.length} chars into #root`)
