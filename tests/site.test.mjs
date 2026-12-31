import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { groups } from '../docs/.vitepress/catalog.mjs'

const dist = new URL('../docs/.vitepress/dist/', import.meta.url)
const read = path => readFileSync(new URL(path, dist), 'utf8')
const home = read('index.html')
const entries = groups.flatMap(group => group.modules)

test('Home shows only the module directory, without a navbar or hero', () => {
  const main = home.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1]
  assert.doesNotMatch(home, /<header\b/)
  assert.doesNotMatch(home, /class="[^"]*VPHomeHero/)
  assert.deepEqual([...main.matchAll(/<h2\b[^>]*>([^<]+)<\/h2>/g)].map(m => m[1]),
    groups.map(g => g.title))
  assert.deepEqual([...main.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(m => m[1]),
    entries.map(m => '/career' + m.link))
  const cards = [...main.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)]
  assert.deepEqual(cards.map(m => m[1].match(/<h3\b[^>]*>([^<]+)<\/h3>/)?.[1]),
    entries.map(m => m.title))
  assert.deepEqual(cards.map(m => m[1].match(/<p\b[^>]*>([^<]*)<\/p>/)?.[1]),
    entries.map(m => m.subtitle))
  assert.equal(new Set(entries.map(m => m.link)).size, entries.length)
})

for (const { title, link } of entries) {
  test(title + ' has a published page and a link back to the homepage', () => {
    const html = read(link.slice(1) + 'index.html')
    assert.ok(html.includes('<title>' + title + ' | Career</title>'))
    assert.ok(html.includes('href="/career/"'))
    assert.ok(html.includes('href="/career' + link + '"'))
  })
}

test('Local search includes all modules', async () => {
  const chunks = new URL('assets/chunks/', dist)
  const file = readdirSync(chunks).find(name => name.startsWith('@localSearchIndexroot.'))
  const { default: index } = await import(new URL(file, chunks))
  const links = Object.values(JSON.parse(index).documentIds).map(id => id.split('#')[0])
  for (const entry of entries) assert.ok(links.includes('/career' + entry.link), entry.title)
})
