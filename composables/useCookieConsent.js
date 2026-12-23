const STORAGE_KEY = 'glid-cookie-consent-v1'
const MAX_AGE = 180 * 24 * 60 * 60 * 1000

export function useCookieConsent() {
	const visible = useState('cookie-notice-visible', () => false)
	const choice = useState('cookie-consent-choice', () => null)
	const config = useRuntimeConfig()

	function loadAnalytics() {
		if (![true, 'true'].includes(config.public.enableGtag) || choice.value !== 'accepted' || document.getElementById('glid-google-tag')) return
		window.dataLayer = window.dataLayer || []
		window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
		const script = document.createElement('script')
		script.id = 'glid-google-tag'
		script.async = true
		script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-NLQTRHVK'
		document.head.appendChild(script)
	}

	function initialize() {
		try {
			const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
			if (saved && ['accepted', 'declined'].includes(saved.choice) && saved.expires > Date.now()) choice.value = saved.choice
		} catch { /* Storage is optional; tracking stays off without consent. */ }
		// Carry withdrawal across a reload even if browser storage has become unavailable.
		const url = new URL(location.href)
		if (url.searchParams.get('glid-cookies') === 'declined') {
			choice.value = 'declined'
			url.searchParams.delete('glid-cookies')
			history.replaceState(history.state, '', url)
		}
		visible.value = choice.value === null
		loadAnalytics()
	}

	function choose(value) {
		const wasLoaded = Boolean(document.getElementById('glid-google-tag'))
		choice.value = value
		visible.value = false
		let saved = false
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify({ choice: value, expires: Date.now() + MAX_AGE }))
			saved = true
		} catch {}
		if (value === 'accepted') return loadAnalytics()
		// Remove accessible Google Analytics cookies, including parent-domain cookies.
		for (const cookie of document.cookie.split(';')) {
			const name = cookie.split('=')[0].trim()
			if (!/^(_ga|_gid|_gat)(_|$)/.test(name)) continue
			const parts = location.hostname.split('.')
			const domains = ['', ...parts.map((_, i) => parts.slice(i).join('.'))]
			for (const domain of domains) document.cookie = `${name}=; Max-Age=0; Path=/;${domain ? ` Domain=${domain};` : ''}`
		}
		// Unload tags already running. A reload cannot depend on storage being available.
		if (wasLoaded) {
			if (saved) location.reload()
			else {
				const url = new URL(location.href)
				url.searchParams.set('glid-cookies', 'declined')
				location.replace(url.href)
			}
		}
	}

	return { visible, choice, initialize, choose, open: () => { visible.value = true } }
}
