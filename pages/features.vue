<script setup>
import { featureGroups } from '~/assets/content/features'

usePageSeo('/features')

// The card repeats the group title, so it stays in view while the slides are pinned.
const groups = featureGroups.map(({ id, subtitle, title, intro, contents }) => ({
	id,
	subtitle,
	title,
	intro,
	slideshow: { subtitle: title, slides: contents }
}))
</script>

<template>
	<div class="features-page">
		<SiteHeader />
		<main id="top">
			<div v-for="(group, index) in groups" :id="group.id" :key="group.id" class="features-page__group">
				<div class="features-page__title layout">
					<component :is="index === 0 ? 'h1' : 'p'" class="layout__third monospace opacity__50">{{ group.subtitle }}</component>
					<div class="layout__second">
						<h2 :id="`${group.id}-title`" class="text-lead">{{ group.title }}</h2>
						<p class="features-page__description">{{ group.intro }}</p>
					</div>
				</div>
				<Slideshow :id="`${group.id}-slides`" :labelledby="`${group.id}-title`" :contents="group.slideshow" />
			</div>
			<!-- <div class="layout">
				<div class="layout__third" aria-hidden="true" />
				<section class="features-page__closing layout__second" aria-labelledby="features-security">
					<h2 id="features-security" class="text-large">Beautiful on the outside.<br>Careful on the inside.</h2>
					<p>Your wallets stay under your control. Take a closer look at how Glid protects your keys and backup.</p>
					<NuxtLink to="/security" class="monospace">How Glid protects you →</NuxtLink>
				</section>
			</div> -->
			<Waitlist />
		</main>
		<SiteFooter />
	</div>
</template>

<style scoped lang="scss">
@use '~/assets/scss/variables' as *;

.features-page {
	main { padding-top: 13vw; }

	&__group { padding-bottom: 6vw; }

	&__title { padding-bottom: 3vw; }

	&__description {
		max-width: 35vw;
		margin-top: 1.2vw;
		color: var(--grey);
	}

	&__closing {
		padding: 2vw 0 6vw;
		p { max-width: 35vw; margin: 2vw 0; color: var(--grey); }
		a { text-decoration: underline; text-underline-offset: .2em; }
	}

	@media (max-width: $break-s) {
		main { padding-top: calc(90px + env(safe-area-inset-top)); }

		&__group { padding-bottom: 64px; }

		&__title {
			padding-bottom: 24px;
			.layout__third { padding-bottom: 20px; }
		}

		&__description {
			max-width: 100%;
			margin-top: 12px;
		}

		&__closing {
			padding: 24px 0 64px;
			p { max-width: 100%; margin: 24px 0; }
		}
	}
}
</style>
