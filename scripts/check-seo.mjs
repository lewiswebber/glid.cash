import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import { seoPages, siteUrl } from '../utils/seo.js'
import { faqCategories } from '../assets/content/faqs.js'

// Run after the production build: validate what crawlers receive, not just schema builders.
const read = path => readFile(new URL(`../.output/public/${path}`, import.meta.url), 'utf8')
const decode = text => text.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
const tags = (html, tag) => [...html.matchAll(new RegExp(`<${tag}\\b[^>]*>`, 'g'))].map(([value]) => Object.fromEntries([...value.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, content]) => [key, decode(content)])))
const schemas = html => [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap(([, json]) => {
	const data = JSON.parse(json)
	assert.equal(data['@context'], 'https://schema.org')
	return data['@graph'] || [data]
})
const pageFiles = await readdir(new URL('../pages/', import.meta.url))
assert.deepEqual(Object.keys(seoPages).sort(), pageFiles.filter(file => file.endsWith('.vue')).map(file => file === 'index.vue' ? '/' : `/${file.slice(0, -4)}`).sort())
for (const [path, page] of Object.entries(seoPages)) {
	const html = await read(`${path === '/' ? '' : path.slice(1) + '/'}index.html`)
	const meta = tags(html, 'meta')
	const oneMeta = key => {
		const matches = meta.filter(tag => tag.name === key || tag.property === key)
		assert.equal(matches.length, 1, `${path}: exactly one ${key}`)
		return matches[0].content
	}
	const titles = [...html.matchAll(/<title>(.*?)<\/title>/g)]
	assert.equal(titles.length, 1)
	assert.equal(decode(titles[0][1]), page.title)
	assert.equal(oneMeta('description'), page.description)
	assert.equal(oneMeta('og:title'), page.title)
	assert.equal(oneMeta('twitter:title'), page.title)
	assert.equal(oneMeta('og:description'), page.description)
	assert.equal(oneMeta('twitter:description'), page.description)
	assert.equal(oneMeta('og:url'), `${siteUrl}${path}`)
	assert.equal(oneMeta('og:image'), `${siteUrl}${page.image || '/og.jpg'}`)
	assert.equal(oneMeta('twitter:image'), `${siteUrl}${page.image || '/og.jpg'}`)
	assert.ok(!oneMeta('robots').includes('noindex'))
	assert.equal(oneMeta('twitter:card'), 'summary_large_image')
	const canonicals = tags(html, 'link').filter(tag => tag.rel === 'canonical')
	assert.deepEqual(canonicals.map(tag => tag.href), [`${siteUrl}${path}`])
	const headingHtml = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '')
	const headings = [...headingHtml.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/g)]
	assert.equal(headings.filter(([, level]) => level === '1').length, 1, `${path}: exactly one H1`)
	assert.equal(headings[0]?.[1], '1', `${path}: first heading is H1`)
	let previousLevel = 0
	for (const [, level, content] of headings) {
		const label = decode(content.replace(/<[^>]*>/g, '')).trim()
		assert.ok(label, `${path}: headings must have text`)
		assert.ok(Number(level) <= previousLevel + 1, `${path}: heading level skipped before "${label}"`)
		previousLevel = Number(level)
	}
	const graph = schemas(html)
	assert.equal(graph.filter(node => node['@type'] === 'Organization').length, 1)
	assert.equal(graph.filter(node => node['@type'] === 'WebSite').length, 1)
	const ids = graph.map(node => node['@id'])
	assert.equal(new Set(ids).size, ids.length)
	const webpage = graph.find(node => ['WebPage', 'FAQPage', 'CollectionPage'].includes(node['@type']))
	assert.equal(webpage.url, `${siteUrl}${path}`)
	assert.ok(ids.includes(webpage.isPartOf['@id']))
	assert.ok(ids.includes(webpage.publisher['@id']))
	assert.equal(graph.filter(node => node['@type'] === 'MobileApplication').length, path === '/' ? 1 : 0)
	if (path === '/support') {
		assert.equal(webpage['@type'], 'FAQPage')
		const faqs = faqCategories.flatMap(category => category.items)
		assert.equal(webpage.mainEntity.length, faqs.length)
		const visible = decode(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '').replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ')
		for (const [index, question] of webpage.mainEntity.entries()) {
			assert.equal(question.name, faqs[index].question)
			assert.ok(visible.includes(question.name))
			assert.ok(visible.includes(question.acceptedAnswer.text), `Answer mismatch: ${question.name}`)
		}
	} else {
		assert.equal(graph.filter(node => node['@type'] === 'FAQPage').length, 0)
	}
	console.log(`SEO HTML checks passed: ${path}`)
}
const sitemap = await read('sitemap.xml')
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url).sort(), Object.keys(seoPages).map(path => `${siteUrl}${path}`).sort())
const robots = await read('robots.txt')
assert.ok(robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`))
assert.ok(robots.includes('Disallow: /api/'))
assert.ok(!robots.includes('Disallow: /\n'))
const llms = await read('llms.txt')
for (const path of Object.keys(seoPages)) assert.ok(llms.includes(`(${siteUrl}${path})`))
assert.ok(llms.includes('open-code'))
assert.ok(llms.includes('sample data'))
assert.ok(!/open[- ]source/i.test(llms))
console.log('Sitemap, robots and llms.txt checks passed.')

// The gallery needs every dark/light and theme variant, but no unreferenced captures.
const gallery = JSON.parse(await readFile(new URL('../assets/content/screens.json', import.meta.url), 'utf8'))
const imageFiles = new Set([
	...gallery.sections.flatMap(section => section.screens.flatMap(screen => Object.values(screen.files))),
	...Object.values(gallery.themes).flatMap(files => Object.values(files))
])
const importedImages = await readdir(new URL('../.output/public/img/screens/', import.meta.url))
assert.deepEqual(importedImages.sort(), [...imageFiles].map(path => path.split('/').at(-1)).sort())
for (const path of imageFiles) {
	assert.match(path, /^\/img\/screens\/[a-z0-9-]+\.jpg$/)
	const image = await readFile(new URL(`../.output/public${path}`, import.meta.url))
	assert.ok(image.length > 0, `Empty screenshot: ${path}`)
}
const galleryHtml = await read('screens/index.html')
assert.equal(schemas(galleryHtml).filter(node => node['@type'] === 'CollectionPage').length, 1)
for (const section of gallery.sections) {
	assert.ok(galleryHtml.includes(`id="${section.id}"`))
	for (const screen of section.screens) assert.ok(galleryHtml.includes(screen.files.dark))
}
console.log(`Gallery checks passed: ${imageFiles.size} referenced images, no unused captures.`)
