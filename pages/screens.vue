<script setup>
import gallery from '~/assets/content/screens.json'

usePageSeo('/screens')

const { $scrollToSection } = useNuxtApp()
const mode = ref('dark')
const theme = ref('gradient')
const variant = ref('sky')
const selectedSection = ref('themes')
const themes = [
	{ id: 'gradient', label: 'Gradient' },
	{ id: 'solid', label: 'Solid' },
	{ id: 'glow', label: 'Glow' },
	{ id: 'wave', label: 'Wave' }
]
const variants = [
	{ id: 'sky', label: 'Sky', dark: '#2B4E64', light: '#517386' },
	{ id: 'sunset', label: 'Sunset', dark: '#88441E', light: '#AC5D31' },
	{ id: 'graphite', label: 'Graphite', dark: '#3A3A45', light: '#555562' },
	{ id: 'forest', label: 'Forest', dark: '#395340', light: '#486650' },
	{ id: 'sand', label: 'Sand', dark: '#774646', light: '#A77070' }
]
const themeScreens = [
	{ id: 'home', caption: 'Wallet home' },
	{ id: 'card', caption: 'Transactions open' },
	{ id: 'send', caption: 'Send' },
	{ id: 'receive', caption: 'Receive' }
]
const navigation = [{ id: 'themes', title: 'Themes' }, ...gallery.sections]
const themeImage = screen => gallery.themes[`${theme.value}-${variant.value}-${screen}`][mode.value]

onMounted(() => {
	try {
		const saved = localStorage.getItem('glid-screens-mode')
		if (saved === 'dark' || saved === 'light') mode.value = saved
	} catch { /* The gallery still works when browser storage is unavailable. */ }
})

function setMode(value) {
	mode.value = value
	try { localStorage.setItem('glid-screens-mode', value) } catch { /* Optional preference. */ }
}

function goToSection(event, id) {
	if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
	if ($scrollToSection?.(id)) event.preventDefault()
}
</script>

<template>
	<div class="screens-page">
		<SiteHeader />
		<main id="top">
			<h1 class="screens-page__title">Glid app screens</h1>
			<div class="screens-page__gallery">
				<aside class="screens-page__sidebar">
					<div class="screens-page__sidebar-inner" data-lenis-prevent>
						<div class="screens-page__explore">
							<p id="screens-explore" class="monospace">Explore the App</p>
							<nav class="screens-page__navigation monospace" aria-labelledby="screens-explore">
								<a v-for="section in navigation" :key="section.id" :href="`#${section.id}`" @click="goToSection($event, section.id)">{{ section.title }}</a>
							</nav>
							<select v-model="selectedSection" class="screens-page__select monospace" aria-labelledby="screens-explore" @change="$scrollToSection(selectedSection)">
								<option v-for="section in navigation" :key="section.id" :value="section.id">{{ section.title }}</option>
							</select>
						</div>
						<div class="screens-page__appearance">
							<p id="screens-appearance" class="monospace">Screenshot Appearance</p>
							<div class="screens-page__picker monospace" role="group" aria-labelledby="screens-appearance">
								<button v-for="value in ['dark', 'light']" :key="value" type="button" :aria-pressed="mode === value" @click="setMode(value)">{{ value }}</button>
							</div>
						</div>
					</div>
				</aside>
				<div class="screens-page__content">
					<section id="themes" class="screens-page__section" aria-labelledby="screens-themes-title">
						<h2 id="screens-themes-title" class="text-title">Themes</h2>
						<p class="screens-page__summary">Four themes with five colour variants each. Explore wallet home, transactions, sending and receiving in your chosen appearance. Glow and Wave animate in the app; these screenshots capture a still moment.</p>
						<div class="screens-page__pickers">
							<div class="screens-page__picker monospace" role="group" aria-label="Theme">
								<button v-for="option in themes" :key="option.id" type="button" :aria-pressed="theme === option.id" @click="theme = option.id">{{ option.label }}</button>
							</div>
							<div class="screens-page__picker-separator" aria-hidden="true" />
							<div class="screens-page__picker monospace" role="group" aria-label="Colour variant">
								<button v-for="option in variants" :key="option.id" type="button" :aria-pressed="variant === option.id" @click="variant = option.id"><span class="screens-page__dot" :style="{ backgroundColor: option[mode] }" aria-hidden="true" />{{ option.label }}</button>
							</div>
						</div>
						<div class="screens-page__grid">
							<figure v-for="screen in themeScreens" :key="screen.id">
								<img :src="themeImage(screen.id)" :alt="`${screen.caption} — ${theme}, ${variant}, ${mode} appearance`" width="630" height="1368" loading="lazy" decoding="async">
								<figcaption class="monospace">{{ screen.caption }}</figcaption>
							</figure>
						</div>
					</section>
					<section v-for="section in gallery.sections" :id="section.id" :key="section.id" class="screens-page__section" :aria-labelledby="`screens-${section.id}-title`">
						<h2 :id="`screens-${section.id}-title`" class="text-title">{{ section.title }}</h2>
						<p class="screens-page__summary">{{ section.summary }}</p>
						<div class="screens-page__grid">
							<figure v-for="screen in section.screens" :key="screen.id">
								<img :src="screen.files[mode]" :alt="`${screen.caption} (${mode} appearance)`" width="630" height="1368" loading="lazy" decoding="async">
								<figcaption class="monospace">{{ screen.caption }}</figcaption>
							</figure>
						</div>
					</section>
				</div>
			</div>
			<Waitlist />
		</main>
		<SiteFooter />
	</div>
</template>

<style scoped lang="scss">
@use '~/assets/scss/variables' as *;

.screens-page {
	color: var(--primarycolor);

	// Keep the page heading available to assistive technology without changing the gallery layout.
	&__title {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
		border: 0;
	}

	&__gallery {
		display: grid;
		grid-template-columns: 18vw minmax(0, 1fr);
		gap: 3vw;
		padding: 10vw 3vw;
	}

	&__sidebar-inner {
		position: sticky;
		top: calc(max(4.08vw, 44px) + 2 * var(--edge));
		max-height: calc(100svh - max(4.08vw, 44px) - 3 * var(--edge));
		overflow-y: auto;
		padding: .3em 0;

		.monospace:not(select) { font-size: calc(var(--text-mono-size) * .85); }
	}

	&__navigation {
		display: flex;
		flex-direction: column;
		gap: .9em;
		margin-top: 2em;
		color: var(--grey);
		a:hover { color: var(--primarycolor); }
	}

	&__select { display: none; }

	&__appearance { margin-top: 3vw; }

	&__section {
		padding-top: 2vw;
		margin-top: 5vw;
		border-top: 1px solid rgb(var(--foreground-rgb) / 20%);
		.text-title { margin-bottom: 1.5vw; font-size: 100%; }
	}

	&__section:first-child { margin-top: 0; padding-top: 0; border-top: 0; }

	// Let the body background fade through the shared sections on this page.
	:deep(.section__grey), :deep(.site-footer) { background-color: transparent; }

	&__summary { max-width: 48vw; color: var(--grey); font-size: 90%; line-height: 1.3; }

	&__pickers {
		display: flex;
		gap: 1vw 2vw;
		margin-top: 1.5vw;

		.screens-page__picker { min-width: 0; align-content: flex-start; margin-top: 0; }
	}

	&__picker-separator {
		flex: 0 0 1px;
		align-self: stretch;
		background: rgb(var(--foreground-rgb) / 20%);
	}

	&__picker {
		display: flex;
		flex-wrap: wrap;
		gap: .5em;
		margin-top: .8em;
		button {
			display: inline-flex;
			align-items: center;
			justify-content: center;
			gap: .5em;
			min-height: max(2.65vw, 44px);
			padding: .7em 1em;
			border: 1px solid rgb(var(--foreground-rgb) / 20%);
			border-radius: 100vmax;
			background: var(--card);
			color: var(--primarycolor);
			cursor: pointer;
			&[aria-pressed='true'] { background: var(--grey); color: var(--bgcolor); }
			&:hover { border-color: var(--grey); }
		}
	}

	&__dot { width: .8em; height: .8em; border-radius: 50%; border: 1px solid rgb(var(--foreground-rgb) / 30%); }

	&__grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 3vw 1.5vw;
		margin-top: 2vw;
		figure { min-width: 0; container-type: inline-size; }
		img {
			width: 100%;
			height: auto;
			aspect-ratio: 630 / 1368;
			// 2.6vw in the four-column grid, proportional to each screenshot at other sizes.
			border-radius: 15.2cqw;
			background: var(--card);
			filter: saturate(1.2);
			@supports (corner-shape: squircle) {
				corner-shape: squircle;
				// Same visual compensation as the phone mask in Slideshow.vue.
				border-radius: calc(15.2cqw * 874 / 500);
			}
		}
		figcaption { margin-top: 1em; line-height: 1.5; text-transform: none; color: var(--grey); }
	}

	a:focus-visible, button:focus-visible, select:focus-visible { outline: 2px solid var(--primarycolor); outline-offset: 3px; }

	@media (max-width: $break-l) {
		&__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
	}

	@media (max-width: $break-s) {
		&__gallery { display: flex; flex-direction: column; gap: 30px; padding: 24px 20px 10svh; }
		&__sidebar-inner {
			position: static;
			max-height: none;
			overflow: visible;
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 12px;
		}
		&__explore > p, &__appearance > p { min-height: 2.4em; }
		&__select {
			display: block;
			width: 100%;
			min-width: 0;
			height: 44px;
			margin-top: .65em;
			padding: 0 12px;
			border: 1px solid rgb(var(--foreground-rgb) / 20%);
			border-radius: 100vmax;
			background: var(--card);
			color: var(--primarycolor);
			font-size: 16px;
			text-transform: none;
		}
		&__navigation { display: none; }
		&__appearance {
			margin-top: 0;
			.screens-page__picker { flex-wrap: nowrap; }
			button { flex: 1; min-width: 0; padding-inline: .7em; }
		}
		&__section { padding-top: 24px; margin-top: 48px; .text-title { margin-bottom: 20px; } }
		&__summary { max-width: none; }
		&__pickers { flex-wrap: wrap; gap: 12px; margin-top: 20px; }
		&__picker-separator { display: none; }
		&__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px 16px; margin-top: 24px; }
	}
}
</style>
