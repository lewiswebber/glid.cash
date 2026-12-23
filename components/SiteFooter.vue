<script setup>
import { GITHUB_URL } from '~/assets/content/links'

const { open: openCookiePreferences } = useCookieConsent()
const { appearance, setAppearance } = useSiteAppearance()
</script>

<template>
	<footer class="site-footer layout monospace">
		<div class="layout__third" aria-hidden="true" />
		<div class="site-footer__content layout__second">
			<span>Glid © {{ new Date().getFullYear() }}</span>
			<nav class="site-footer__links" aria-label="Footer">
				<NuxtLink to="/screens" class="hover_effect"><span>Screens</span></NuxtLink>
				<NuxtLink to="/privacy" class="hover_effect"><span>Privacy</span></NuxtLink>
				<button type="button" class="site-footer__cookies hover_effect" @click="openCookiePreferences"><span>Cookies</span></button>
				<NuxtLink to="/terms" class="hover_effect"><span>Terms</span></NuxtLink>
				<a :href="GITHUB_URL" class="hover_effect" target="_blank" rel="noopener"><span>GitHub</span></a>
			</nav>
			<div class="site-footer__appearance" role="group" aria-label="Site appearance">
				<button v-for="mode in ['light', 'dark', 'auto']" :key="mode" type="button" :aria-pressed="appearance === mode" @click="setAppearance(mode)">{{ mode }}</button>
			</div>
		</div>
	</footer>
</template>

<style scoped lang="scss">
@use '~/assets/scss/variables' as *;

.site-footer {
	position: relative;
	background-color: var(--bgcolor);
	padding-top: 0;
	padding-bottom: env(safe-area-inset-bottom);
	color: var(--grey);

	&__content {
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: 16px;
		padding: 2vw 0;
		border-top: 1px solid rgb(var(--foreground-rgb) / 20%);
	}

	// Copyright on the left, links together on the right (same spacing as the nav links).
	&__links {
		display: flex;
		flex-wrap: wrap;
		gap: 1.2em;
	}

	&__cookies {
		border: 0; padding: 0; background: transparent; color: inherit; font: inherit; cursor: pointer;
		text-transform: uppercase;
		&:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
	}

	&__appearance {
		display: flex;
		padding: 3px;
		border: 1px solid rgb(var(--foreground-rgb) / 20%);
		border-radius: 6px;
		gap: 2px;

		button {
			padding: 7px 10px;
			border: 0;
			border-radius: 3px;
			background: transparent;
			color: var(--primarycolor);
			text-transform: capitalize;
			cursor: pointer;

			&[aria-pressed='true'] { background: var(--primarycolor); color: var(--bgcolor); }
			&:focus-visible { outline: 2px solid var(--primarycolor); outline-offset: 3px; }
		}
	}

	@media (max-width: $break-s) {
		padding: 24px 20px calc(24px + env(safe-area-inset-bottom));
		border-top: 1px solid rgb(var(--foreground-rgb) / 20%);

		.layout__third {
			display: none;
		}

		&__content {
			padding: 0;
			border-top: 0;
		}
	}
}
</style>
