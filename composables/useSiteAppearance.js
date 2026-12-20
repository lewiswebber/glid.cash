const STORAGE_KEY = 'glid-site-appearance'
const validMode = value => ['light', 'dark', 'auto'].includes(value) ? value : 'auto'

export function useSiteAppearance() {
	const appearance = useState('site-appearance', () => 'auto')
	const resolvedAppearance = useState('site-resolved-appearance', () => 'dark')

	function apply() {
		document.documentElement.dataset.appearance = appearance.value
		resolvedAppearance.value = appearance.value === 'auto'
			? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
			: appearance.value
	}

	function setAppearance(value) {
		appearance.value = validMode(value)
		apply()
		try { localStorage.setItem(STORAGE_KEY, appearance.value) } catch {}
	}

	function initializeAppearance() {
		appearance.value = validMode(document.documentElement.dataset.appearance)
		apply()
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

	return { appearance, resolvedAppearance, setAppearance, initializeAppearance }
}
