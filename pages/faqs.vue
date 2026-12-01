<script setup>
import { faqCategories } from '~/assets/content/faqs'

usePageSeo('/faqs', faqCategories)
</script>

<template>
	<div class="faqs-page">
		<SiteHeader />
		<main id="top">
			<div class="layout">
				<div class="layout__third" aria-hidden="true" />
				<div class="faqs-page__intro layout__second">
					<h1>FAQs</h1>
					<p class="text-large">A few answers about Glid, the TestFlight beta, your keys and backups, and what’s coming next. Glid is still in beta, and we’ll keep this page updated as things develop.</p>
				</div>
			</div>
			<FaqAccordion :categories="faqCategories" />
			<Waitlist />
		</main>
		<SiteFooter />
	</div>
</template>

<style scoped lang="scss">
@use '~/assets/scss/variables' as *;
.faqs-page {
	&__intro {
		color: var(--grey);
		padding: 10vw 0 5vw;
		line-height: 1.5;
		h1 { color: var(--primarycolor); margin-bottom: 32px; }
		p { max-width: 44.75vw; margin-bottom: 12px; }
	}
	@media (max-width: $break-s) {
		&__intro {
			padding: 20svh 0 5svh;
			p { max-width: 100%; }
		}
	}
}
</style>
