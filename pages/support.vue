<script setup>
import { faqCategories } from '~/assets/content/faqs'

usePageSeo('/support', faqCategories)

const intro = ref(null)
const { $initHomeAnimations } = useNuxtApp()
let cleanup
onMounted(() => { cleanup = $initHomeAnimations?.(intro.value) })
onBeforeUnmount(() => cleanup?.())
</script>

<template>
	<div class="support-page">
		<SiteHeader />
		<main id="top">
			<div class="support-page__intro layout">
				<p class="layout__third monospace opacity__50">Support</p>
				<div ref="intro" class="layout__second">
					<!-- <h1>How can we help?</h1> -->
					<p class="text-large">Answers about getting started, payments, backup and the Glid beta. If your question isn’t here, write to us.</p>
					<p><a href="mailto:hello@stud.house" class="support-page__contact text-large hover_effect"><span>Contact support</span><span class="support-page__arrow" aria-hidden="true" /></a></p>
					<!-- <p class="monospace">Please never send your recovery phrase, PIN or backup password.</p> -->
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
.support-page {

	main { padding-top: 13vw; }

	&__intro {
		color: var(--grey);
		
		line-height: 1.5;
		h1 { color: var(--primarycolor); margin-bottom: 32px; }
		p { max-width: 44.75vw; margin-bottom: 24px; }
	}
	&__contact {
		display: inline-flex;
		align-items: center;
		gap: .5em;
		color: var(--primarycolor);
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: .15em;
	}
	&__arrow {
		width: .75em;
		height: .75em;
		flex-shrink: 0;
		background: currentColor;
		mask: url('/img/arrow_ne.svg') center / contain no-repeat;
	}
	@media (max-width: $break-s) {
		main { padding-top: calc(90px + env(safe-area-inset-top)); }

		&__intro {
			padding: 10px 20px 5svh;
			p { max-width: 100%; }
			> .layout__third { margin-bottom: 0; }
		}
	}
}
</style>
