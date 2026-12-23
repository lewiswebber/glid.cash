import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import { readFileSync } from 'node:fs'

const source = readFileSync(new URL('../composables/useCookieConsent.js', import.meta.url), 'utf8').replace('export function', 'function')
function setup(saved, { enabled = true, blocked = false, href = 'https://glid.cash/' } = {}) {
	const storage = new Map(saved ? [['glid-cookie-consent-v1', JSON.stringify(saved)]] : [])
	const scripts = []
	let reloads = 0
	const context = vm.createContext({
		URL,
		history: { state: null, replaceState: () => {} },
		useState: (_, initial) => ({ value: initial() }),
		useRuntimeConfig: () => ({ public: { enableGtag: enabled } }),
		localStorage: {
			getItem: key => { if (blocked) throw Error(); return storage.get(key) ?? null },
			setItem: (key, value) => { if (blocked) throw Error(); storage.set(key, value) }
		},
		window: {},
		document: { cookie: '', getElementById: id => scripts.find(script => script.id === id), createElement: () => ({}), head: { appendChild: script => scripts.push(script) } },
		location: { href, hostname: 'glid.cash', reload: () => reloads++, replace: () => reloads++ }
	})
	vm.runInContext(source, context)
	return { consent: vm.runInContext('useCookieConsent()', context), scripts, storage, reloads: () => reloads }
}

test('no tracking before consent; decline persists without loading tags', () => {
	const { consent, scripts, storage } = setup()
	consent.initialize()
	assert.equal(consent.visible.value, true)
	assert.equal(scripts.length, 0)
	consent.choose('declined')
	assert.equal(scripts.length, 0)
	assert.equal(JSON.parse(storage.get('glid-cookie-consent-v1')).choice, 'declined')
})
test('accept loads once; withdrawal saves refusal and unloads running tags', () => {
	const { consent, scripts, storage, reloads } = setup()
	consent.initialize()
	consent.choose('accepted')
	consent.choose('accepted')
	assert.equal(scripts.length, 1)
	consent.open()
	assert.equal(consent.visible.value, true)
	consent.choose('declined')
	assert.equal(JSON.parse(storage.get('glid-cookie-consent-v1')).choice, 'declined')
	assert.equal(reloads(), 1)
})
test('only unexpired acceptance enables tracking on a return visit', () => {
	for (const [choice, expires, expected] of [['accepted', Date.now() + 10000, 1], ['declined', Date.now() + 10000, 0], ['accepted', 1, 0]]) {
		const { consent, scripts } = setup({ choice, expires })
		consent.initialize()
		assert.equal(scripts.length, expected)
	}
})
test('blocked storage and disabled analytics are handled safely', () => {
	const blocked = setup(null, { blocked: true })
	blocked.consent.initialize()
	assert.equal(blocked.scripts.length, 0)
	blocked.consent.choose('declined')
	const disabled = setup(null, { enabled: false })
	disabled.consent.initialize()
	disabled.consent.choose('accepted')
	assert.equal(disabled.scripts.length, 0)
})

test('withdrawal survives reload when storage is blocked', () => {
	const { consent, scripts, reloads } = setup(null, { blocked: true })
	consent.initialize()
	consent.choose('accepted')
	assert.equal(scripts.length, 1)
	consent.choose('declined')
	assert.equal(reloads(), 1)
	const returned = setup({ choice: 'accepted', expires: Date.now() + 10000 }, { href: 'https://glid.cash/?glid-cookies=declined' })
	returned.consent.initialize()
	assert.equal(returned.scripts.length, 0)
	assert.equal(returned.consent.choice.value, 'declined')
})
