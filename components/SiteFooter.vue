<script setup>
import { GITHUB_URL } from '~/assets/content/links'
</script>

<template>
	<footer class="site-footer layout monospace">
		<div class="layout__third" aria-hidden="true" />
		<div class="site-footer__content layout__second">
			<span>Glid © {{ new Date().getFullYear() }}</span>
			<nav class="site-footer__links" aria-label="Footer">
				<NuxtLink to="/screens" class="hover_effect"><span>Screens</span></NuxtLink>
				<NuxtLink to="/faqs" class="hover_effect"><span>FAQs</span></NuxtLink>
				<NuxtLink to="/privacy" class="hover_effect"><span>Privacy</span></NuxtLink>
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
	// Clear the fixed bottom nav (pill height plus its inset, twice).
	padding-bottom: calc(max(4.08vw, 44px) + 2 * var(--edge));
	color: var(--grey);

	&__content {
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: 16px;
		padding: 2vw 0;
		border-top: 1px solid rgb(255 255 255 / 20%);
	}

	// Copyright on the left, links together on the right (same spacing as the nav links).
	&__links {
		display: flex;
		flex-wrap: wrap;
		gap: 1.2em;
	}

	@media (max-width: $break-s) {
		padding: 24px 20px 104px;
		border-top: 1px solid rgb(255 255 255 / 20%);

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
