<script setup>
import { TESTFLIGHT_URL } from '~/assets/content/links'

const route = useRoute()
const router = useRouter()
const { $lenis, $scrollToSection } = useNuxtApp()

// Waitlist is on every page; About and Design are on the homepage. Plain clicks
// scroll without adding a hash, with cross-page targets passed through router state.
// Real hrefs preserve section navigation in new tabs and without JavaScript.
const links = [
	// About and Design are desktop only: on mobile the bar keeps just the two calls to
	// action, the waitlist and TestFlight.
	{ id: 'intro', label: 'About', desktopOnly: true },
	{ id: 'design', label: 'Design', desktopOnly: true },
	{ id: 'waitlist', label: 'Waitlist', mobileLabel: 'Join Waitlist' }
]

// Plain left clicks only; modified clicks (new tab, etc.) keep the default.
const isPlainClick = event => event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey

function goToSection(event, id) {
	if (!isPlainClick(event)) return
	event.preventDefault()
	if (route.path === '/' || id === 'waitlist') $scrollToSection(id)
	else router.push({ path: '/', state: { section: id } })
}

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
	<header class="site-header monospace">
		<nav class="site-header__nav site-header__pill" aria-label="Main navigation">
			<NuxtLink to="/" class="site-header__logo" aria-label="Glid homepage" @click="scrollHome">
				<img src="/logo.svg" width="159" height="72" alt="Glid">
			</NuxtLink>
			<div class="site-header__links">
				<a v-for="link in links" :key="link.id" :href="link.id === 'waitlist' ? '#waitlist' : `/#${link.id}`" class="hover_effect" :class="{ 'site-header__link--desktop': link.desktopOnly }" @click="goToSection($event, link.id)"><span :class="{ 'site-header__label--desktop': link.mobileLabel }">{{ link.label }}</span><span v-if="link.mobileLabel" class="site-header__label--mobile">{{ link.mobileLabel }}</span></a>
			</div>
		</nav>
		<a :href="TESTFLIGHT_URL" class="site-header__cta site-header__pill hover_effect" target="_blank" rel="noopener">
			<span>TestFlight</span>
			<img src="/img/arrow_ne.svg" class="site-header__cta-icon" width="24" height="24" alt="" aria-hidden="true">
		</a>
	</header>
</template>

<style lang="scss">
@use '~/assets/scss/variables' as *;

/* Desktop sizes from the Figma 1665 frame, in vw. */
.site-header {
	position: fixed;
	z-index: 11;
	right: var(--edge);
	bottom: var(--edge);
	left: var(--edge);
	display: grid;
	grid-template-columns: 1fr auto 1fr;
	align-items: center;
	color: #fff;
	pointer-events: none;

	&__pill {
		display: flex;
		align-items: center;
		height: max(4.08vw, 44px);
		padding: 0 1.92vw;
		border-radius: var(--radius);
		background: rgb(255 255 255 / 20%);
		-webkit-backdrop-filter: blur(2.8vw);
		backdrop-filter: blur(2.8vw);
		pointer-events: auto;
	}

	&__nav {
		grid-column: 2;
		min-width: 30.27vw;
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

	// A link's mobile label; the first <span> stays the desktop one (the hover scramble uses it).
	&__label--mobile {
		display: none;
	}

	&__cta {
		grid-column: 3;
		justify-self: end;
		justify-content: center;
		min-width: 9.49vw;
		gap: calc(0.5em + 0.96vw);
		padding-right: 0.96vw;
	}

	&__cta-icon {
		display: block;
		flex-shrink: 0;
		width: 1.25em;
		height: 1.25em;
	}

	/* Mobile: one full-width bar along the bottom. */
	@media (max-width: $break-s) {
		bottom: calc(var(--edge) + env(safe-area-inset-bottom));
		grid-template-columns: 1fr auto;
		gap: 6px;

		&__pill {
			height: 50px;
			padding: 0 14px;
			border-radius: 10px;
			-webkit-backdrop-filter: blur(24px);
			backdrop-filter: blur(24px);
		}

		&__nav {
			grid-column: 1;
			min-width: 0;
		}

		&__logo img {
			width: 54px;
		}

		&__links {
			gap: 1.4em;
			padding-left: 10px;
		}

		&__link--desktop,
		&__label--desktop {
			display: none;
		}

		&__label--mobile {
			display: inline;
		}

		&__cta {
			grid-column: 2;
			min-width: 0;
			gap: calc(0.5em + 7px);
			padding-right: 7px;
		}
	}
}
</style>
