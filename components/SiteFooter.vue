<script setup>
import { GITHUB_URL } from '~/assets/content/links'

const { open: openCookiePreferences } = useCookieConsent()
</script>

<template>
	<footer class="site-footer layout monospace">
		<div class="layout__third" aria-hidden="true" />
		<div class="site-footer__content layout__second">
			<span>Glid © {{ new Date().getFullYear() }}</span>
			<nav class="site-footer__links" aria-label="Footer">
				<NuxtLink to="/screens" class="hover_effect"><span>Screens</span></NuxtLink>
				<NuxtLink to="/security" class="site-footer__mobile-link hover_effect"><span>Security</span></NuxtLink>
				<NuxtLink to="/privacy" class="hover_effect"><span>Privacy</span></NuxtLink>
				<button type="button" class="site-footer__cookies hover_effect" @click="openCookiePreferences"><span>Cookies</span></button>
				<NuxtLink to="/terms" class="hover_effect"><span>Terms</span></NuxtLink>
				<a :href="GITHUB_URL" class="hover_effect" target="_blank" rel="noopener"><span>GitHub</span></a>
			</nav>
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

	// Copyright on the left, links together on the right (same spacing as the nav links). The
	// spacing is each link's padding, not a gap, so it's all tappable; negative margins keep the
	// text where a gap would put it, wrapped lines included.
	&__links {
		--link-gap: 1.2em;
		--tap: 12px;
		display: flex;
		flex-wrap: wrap;
		margin: calc(var(--link-gap) / -2);

		> * {
			display: block;
			margin-block: calc(var(--link-gap) / 2 - var(--tap));
			padding: var(--tap) calc(var(--link-gap) / 2);
		}
	}

	// Security is in the header on desktop only.
	&__mobile-link { display: none; }

	&__cookies {
		border: 0; background: transparent; color: inherit; font: inherit; cursor: pointer;
		text-transform: uppercase;
		&:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
	}

	@media (max-width: $break-s) {
		padding: 24px 20px calc(24px + env(safe-area-inset-bottom));
		border-top: 1px solid rgb(var(--foreground-rgb) / 20%);

		&__mobile-link { display: block; }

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
