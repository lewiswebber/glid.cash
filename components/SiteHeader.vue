<script setup>
import { TESTFLIGHT_URL } from '~/assets/content/links'

const route = useRoute()
const { $lenis, $initHomeAnimations } = useNuxtApp()
const header = ref(null)
const { resolvedAppearance, toggleAppearance } = useSiteAppearance()
// The appearance is only known in the browser, so the pressed state waits for mount (the icon is CSS).
const mounted = ref(false)
let cleanupAnimations

onMounted(() => {
	mounted.value = true
	cleanupAnimations = $initHomeAnimations?.(header.value)
})
onBeforeUnmount(() => cleanupAnimations?.())

const links = [
	{ to: '/features', label: 'Features' },
	{ to: '/security', label: 'Security' },
	{ to: '/support', label: 'Support' }
]

// Plain left clicks only; modified clicks (new tab, etc.) keep the default.
const isPlainClick = event => event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey

// On the homepage, the logo scrolls back to the top instead of reloading.
function scrollHome(event) {
	if (route.path !== '/' || !isPlainClick(event)) return

	event.preventDefault()
	const immediate = window.matchMedia('(prefers-reduced-motion: reduce)').matches
	if ($lenis) {
		$lenis.scrollTo(0, { immediate })
	} else {
		window.scrollTo({ top: 0, behavior: immediate ? 'instant' : 'smooth' })
	}
}
</script>

<template>
	<header ref="header" class="site-header monospace" data-animation-scope>
		<nav class="site-header__nav site-header__pill" aria-label="Main navigation">
			<NuxtLink to="/" class="site-header__logo" aria-label="Glid homepage" @click="scrollHome">
				<img src="/logo.svg" width="159" height="72" alt="Glid">
			</NuxtLink>
			<div class="site-header__links">
				<NuxtLink v-for="link in links" :key="link.to" :to="link.to" class="hover_effect" :class="{ 'site-header__desktop-link': link.to === '/security' }"><span>{{ link.label }}</span></NuxtLink>
				<a :href="TESTFLIGHT_URL" class="site-header__testflight" target="_blank" rel="noopener">TestFlight</a>
			</div>
		</nav>
		<div class="site-header__actions">
			<CookieNotice />
			<button
				type="button"
				class="site-header__appearance site-header__pill"
				aria-label="Dark mode"
				:aria-pressed="mounted ? resolvedAppearance === 'dark' : undefined"
				@click="toggleAppearance"
			>
				<!-- Shows the current appearance: sun in light mode, moon in dark. -->
				<svg class="site-header__sun" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
					<circle cx="12" cy="12" r="4.25" />
					<path d="M12 2.5v2.25M12 19.25v2.25M2.5 12h2.25M19.25 12h2.25M5.28 5.28l1.6 1.6M17.12 17.12l1.6 1.6M5.28 18.72l1.6-1.6M17.12 6.88l1.6-1.6" />
				</svg>
				<svg class="site-header__moon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
					<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
				</svg>
			</button>
			<a :href="TESTFLIGHT_URL" class="site-header__cta site-header__pill hover_effect" target="_blank" rel="noopener">
				<span>TestFlight</span>
				<img src="/img/arrow_ne.svg" width="24" height="24" alt="" aria-hidden="true">
			</a>
		</div>
	</header>
</template>

<style lang="scss">
@use '~/assets/scss/variables' as *;

/* Desktop sizes from the Figma 1665 frame, in vw. */
.site-header {
	--header-pill-height: var(--nav-height);
	position: fixed;
	z-index: 11;
	right: var(--edge);
	top: var(--edge);
	left: var(--edge);
	display: grid;
	grid-template-columns: auto 1fr;
	align-items: center;
	color: #fff;
	pointer-events: none;

	&__pill {
		display: flex;
		align-items: center;
		height: var(--header-pill-height);
		padding: 0 1.92vw;
		border-radius: var(--radius);
		background: var(--nav-background);
		-webkit-backdrop-filter: blur(2.8vw);
		backdrop-filter: blur(2.8vw);
		pointer-events: auto;
	}

	&__nav {
		grid-column: 1;
		min-width: 29.27vw;
	}

	// Tap targets fill the pill's height; the logo's also reaches into the pill's left padding.
	&__logo {
		display: flex;
		align-items: center;
		flex-shrink: 0;
		align-self: stretch;
		margin-left: -1.92vw;
		padding-left: 1.92vw;

		img {
			display: block;
			width: max(3.94vw, 42px); // wider than the old © logo so "glid" keeps its size
			height: auto;
		}
	}

	// The space between links is each link's padding (half either side), not a gap, so the whole
	// space is tappable; negative margins keep the text where a gap would put it.
	&__links {
		--link-gap: 1.2em;
		display: flex;
		flex: 1;
		align-self: stretch;
		justify-content: center;
		margin: 0 calc(var(--link-gap) / -2);
		padding-left: 1.92vw;
		white-space: nowrap;

		> :where(a) {
			display: flex;
			align-items: center;
			padding: 0 calc(var(--link-gap) / 2);
		}
	}

	/* Mobile only; desktop has the separate pill. */
	&__testflight { display: none; }

	&__actions {
		grid-column: 2;
		justify-self: end;
		display: flex;
		align-items: center;
		gap: calc(var(--edge) / 4);
	}

	// A square pill; the icon comes from the appearance tokens, so it's right before hydration.
	&__appearance {
		justify-content: center;
		width: var(--header-pill-height);
		padding: 0;
		border: 0;
		color: inherit;
		cursor: pointer;

		svg {
			width: 40%;
			height: auto;
			fill: none;
			stroke: currentColor;
			stroke-width: 1.5;
			stroke-linecap: round;
			stroke-linejoin: round;
		}

		&:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
	}

	&__sun { display: var(--appearance-sun); }
	&__moon { display: var(--appearance-moon); }

	&__cta {
		gap: .75em;
		white-space: nowrap;

		img { width: 1.25em; height: 1.25em; }
	}

	/* Mobile: one wide pill, with TestFlight as the last link, and the appearance square beside it.
	(The cookie notice is fixed to the bottom there.) */
	@media (max-width: $break-s) {
		top: calc(var(--edge) + env(safe-area-inset-top));
		grid-template-columns: minmax(0, 1fr) auto;
		column-gap: calc(var(--edge) / 2);

		&__pill {
			height: var(--header-pill-height);
			padding: 0 14px;
			border-radius: 10px;
			-webkit-backdrop-filter: blur(24px);
			backdrop-filter: blur(24px);
		}

		&__nav {
			min-width: 0;
		}

		&__cta { display: none; }

		&__appearance { padding: 0; }

		&__testflight { display: flex; }

		// No room beside the appearance square; Security is in the footer on mobile.
		&__desktop-link { display: none; }

		&__logo {
			margin-left: -14px;
			padding-left: 14px;

			img { width: clamp(42px, 13vw, 54px); }
		}

		&__links {
			--link-gap: clamp(8px, 2.8vw, 18px);
			padding-left: 10px;
			justify-content: flex-end;
			font-size: clamp(9.5px, 2.95vw, 12px); // three links must fit beside the square from 320px up
		}
	}
}
</style>
