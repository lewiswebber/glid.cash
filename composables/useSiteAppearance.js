const STORAGE_KEY = 'glid-site-appearance'
const validMode = value => ['light', 'dark', 'auto'].includes(value) ? value : 'auto'
// How long colours ease across when the appearance changes (matches main.scss).
const TRANSITION_MS = 400
let transitionTimer = 0

// Colours only ease while the appearance changes, so hovers keep their own timing.
function easeColours() {
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
	const root = document.documentElement
	root.classList.add('appearance-transition')
	clearTimeout(transitionTimer)
	transitionTimer = setTimeout(() => root.classList.remove('appearance-transition'), TRANSITION_MS + 100)
}

export function useSiteAppearance() {
	const appearance = useState('site-appearance', () => 'auto')
	const resolvedAppearance = useState('site-resolved-appearance', () => 'dark')

	function apply(ease = true) {
		if (ease) easeColours()
		document.documentElement.dataset.appearance = appearance.value
		resolvedAppearance.value = appearance.value === 'auto'
			? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
			: appearance.value
	}

	function setAppearance(value) {
		appearance.value = validMode(value)
		apply()
		try {
			if (appearance.value === 'auto') localStorage.removeItem(STORAGE_KEY)
			else localStorage.setItem(STORAGE_KEY, appearance.value)
		} catch {}
	}

	// Switch to the opposite of what's showing. Landing back on the system's appearance returns
	// to auto, so the site follows the system again.
	function toggleAppearance() {
		const next = resolvedAppearance.value === 'dark' ? 'light' : 'dark'
		const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
		setAppearance(next === system ? 'auto' : next)
	}

	function initializeAppearance() {
		appearance.value = validMode(document.documentElement.dataset.appearance)
		apply(false)
		const media = window.matchMedia('(prefers-color-scheme: dark)')
		const onStorage = event => {
			if (event.key !== STORAGE_KEY && event.key !== null) return
			appearance.value = validMode(event.newValue)
			apply()
		}
		media.addEventListener('change', apply)
		window.addEventListener('storage', onStorage)
		return () => {
			media.removeEventListener('change', apply)
			window.removeEventListener('storage', onStorage)
		}
	}

	return { appearance, resolvedAppearance, setAppearance, toggleAppearance, initializeAppearance }
}
