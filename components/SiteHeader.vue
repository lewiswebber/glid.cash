<script setup>
import { TESTFLIGHT_URL } from '~/assets/content/links'

const route = useRoute()
const { $lenis, $initHomeAnimations } = useNuxtApp()
const header = ref(null)
let cleanupAnimations

onMounted(() => { cleanupAnimations = $initHomeAnimations?.(header.value) })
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
				<NuxtLink v-for="link in links" :key="link.to" :to="link.to" class="hover_effect"><span>{{ link.label }}</span></NuxtLink>
				<a :href="TESTFLIGHT_URL" class="site-header__testflight" target="_blank" rel="noopener">TestFlight</a>
			</div>
		</nav>
		<div class="site-header__actions">
			<CookieNotice />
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
	--header-pill-height: max(4.08vw, 44px);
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

	&__logo {
		display: block;
		flex-shrink: 0;

		img {
			display: block;
			width: max(3.94vw, 42px); // wider than the old © logo so "glid" keeps its size
			height: auto;
		}
	}

	&__links {
		display: flex;
		flex: 1;
		justify-content: center;
		gap: 1.2em;
		padding-left: 1.92vw;
		white-space: nowrap;
	}

	/* Mobile only; desktop has the separate pill. */
	&__testflight { display: none; }

	&__actions {
		grid-column: 2;
		justify-self: end;
		display: flex;
		align-items: center;
		gap: calc(var(--edge) / 2);
	}

	&__cta {
		gap: .75em;
		white-space: nowrap;

		img { width: 1.25em; height: 1.25em; }
	}

	/* Mobile: one full-width pill, with TestFlight as the last link. */
	@media (max-width: $break-s) {
		--header-pill-height: 50px;
		top: calc(var(--edge) + env(safe-area-inset-top));
		grid-template-columns: 1fr;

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

		&__actions {
			grid-column: 1;
			width: 100%;
		}

		&__cta { display: none; }

		&__testflight { display: inline; }

		&__logo img {
			width: clamp(42px, 13vw, 54px);
		}

		&__links {
			gap: clamp(8px, 2.8vw, 18px);
			padding-left: 10px;
			justify-content: flex-end;
			font-size: clamp(9.5px, 2.95vw, 12px); // four links must fit from 320px up
		}
	}
}
</style>
