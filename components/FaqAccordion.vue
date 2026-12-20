<script setup>
import { gsap } from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

const props = defineProps({ categories: { type: Array, required: true } })
const root = ref(null)
const openId = ref(null)
const { $lenis } = useNuxtApp()
const hovered = new WeakMap()
const number = index => String(index + 1).padStart(3, '0')
const itemId = (category, item) => `faq-${category}-${item}`
const duration = seconds => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : seconds

function clearHover(row) {
	gsap.killTweensOf(row)
	gsap.set(row, { '--accordion-origin': '0%' })
	gsap.to(row, { '--anim': 0, duration: duration(0.1), ease: 'power2.inOut' })
}

function hover(row, entering) {
	hovered.set(row, entering)
	if (row.dataset.id === openId.value) return
	if (entering) {
		gsap.killTweensOf(row)
		gsap.set(row, { '--accordion-origin': '100%' })
		gsap.to(row, {
			'--anim': 1, duration: duration(0.2), ease: 'power2.out',
			onComplete: () => { if (!hovered.get(row)) clearHover(row) }
		})
	} else if (parseFloat(getComputedStyle(row).getPropertyValue('--anim')) >= 0.98) {
		clearHover(row)
	}
}

function toggle(id) {
	openId.value = openId.value === id ? null : id
	root.value.querySelectorAll('.faq-accordion__row').forEach(row => {
		const content = row.querySelector('.faq-accordion__content')
		const opening = row.dataset.id === openId.value
		gsap.killTweensOf(content)
		if (opening) {
			hovered.set(row, false)
			gsap.killTweensOf(row)
			gsap.set(row, { '--anim': 0 })
		}
		gsap.to(content, {
			height: opening ? 'auto' : 0,
			duration: duration(0.5), ease: 'expo.out',
			onUpdate: () => $lenis?.resize(),
			onComplete: () => ScrollTrigger.refresh()
		})
	})
}

onBeforeUnmount(() => {
	gsap.killTweensOf(root.value.querySelectorAll('.faq-accordion__row, .faq-accordion__content'))
})
</script>

<template>
	<div ref="root" class="faq-accordion">
		<section v-for="(category, categoryIndex) in props.categories" :key="category.category" :aria-labelledby="`faq-category-${categoryIndex}`">
			<div class="layout faq-accordion__category">
				<div class="layout__third" aria-hidden="true" />
				<h2 :id="`faq-category-${categoryIndex}`" class="layout__second monospace">{{ number(categoryIndex) }} {{ category.category }}</h2>
			</div>
			<ol class="faq-accordion__list">
				<li v-for="(faq, index) in category.items" :key="itemId(categoryIndex, index)" class="faq-accordion__row" :data-id="itemId(categoryIndex, index)" :class="{ 'is-open': openId === itemId(categoryIndex, index) }" @mouseenter="hover($event.currentTarget, true)" @mouseleave="hover($event.currentTarget, false)">
					<div class="layout">
						<div class="layout__third monospace opacity__50 faq-accordion__number" aria-hidden="true">Nº{{ number(index) }}</div>
						<div class="layout__second">
							<h3 class="faq-accordion__question">
								<button :id="`${itemId(categoryIndex, index)}-question`" type="button" :aria-expanded="openId === itemId(categoryIndex, index)" :aria-controls="`${itemId(categoryIndex, index)}-answer`" @click="toggle(itemId(categoryIndex, index))">
									{{ faq.question }}
									<img :src="openId === itemId(categoryIndex, index) ? '/img/minus.svg' : '/img/plus.svg'" class="faq-accordion__more" width="24" height="24" alt="" aria-hidden="true">
								</button>
							</h3>
							<div :id="`${itemId(categoryIndex, index)}-answer`" class="faq-accordion__content" :aria-hidden="openId !== itemId(categoryIndex, index)" :inert="openId !== itemId(categoryIndex, index)">
								<p class="faq-accordion__answer">{{ faq.answer }}<template v-if="faq.link">{{ ' ' }}<a :href="faq.link.href">{{ faq.link.label }}</a>{{ faq.afterLink }}</template></p>
							</div>
						</div>
					</div>
				</li>
			</ol>
		</section>
	</div>
</template>

<style scoped lang="scss">
@use '~/assets/scss/variables' as *;

.faq-accordion {
	padding-bottom: 10vw;
	line-height: 1.2;

	&__list { list-style: none; padding-bottom: 3vw; }
	&__row {
		--anim: 0;
		color: color-mix(in srgb, var(--primarycolor), #fff calc(var(--anim) * 100%));
		position: relative;
		isolation: isolate;
		overflow: hidden;
		transition: color .1s ease;

		&::before {
			content: '';
			position: absolute;
			inset: 0;
			height: calc(100% + 3px);
			z-index: var(--accordion-layer);
			pointer-events: none;
			mix-blend-mode: var(--accordion-blend);
			background: var(--accordion-fill);
			transform-origin: 50% var(--accordion-origin, 100%);
			transform: scaleY(var(--anim));
		}
		&::after {
			content: '';
			position: absolute;
			bottom: 0;
			left: 3vw;
			width: 94vw;
			border-bottom: 1px solid rgb(var(--foreground-rgb) / 50%);
		}
		&:last-child::after { display: none; }
		&.is-open { --anim: 0 !important; }
		> .layout { position: relative; z-index: 1; padding: .5vw 3vw; }
	}
	&__question {
		font-size: 110%;
		line-height: 1.2;
		button {
			display: block;
			width: 100%;
			padding-right: 4vw;
			border: 0;
			color: inherit;
			background: none;
			text-align: left;
			cursor: pointer;
			&::after { content: ''; position: absolute; inset: 0; }
			&:focus-visible { outline: 1px solid currentColor; outline-offset: 3px; }
		}
	}
	&__more {
		filter: invert(calc(var(--accordion-icon-invert) * (1 - var(--anim))));
		position: absolute;
		right: 3vw;
		top: .5vw;
		width: 1.32em;
		height: 1.32em;
		transition: all .3s ease;
		opacity: .3;
	}
	&__content { position: relative; height: 0; overflow: hidden; }
	&__answer {
		max-width: 70%;
		padding: 2.5vw 0 5vw;
		font-family: var(--font-sans);
		font-size: var(--text-body-size);
		line-height: 1.5;
		color: var(--grey);
		a { text-decoration: underline; text-underline-offset: .2em; overflow-wrap: anywhere; }
	}
	@media (max-width: $break-s) {
		&__list { padding: 20px 0 60px; font-size: 90%; }
		&__row {
			padding: .5vw 0;
		}
		&__number { display: none; }
		&__question {
			font-size: 120%;
			button { padding: 10px 40px 10px 0; }
		}
		&__more { width: 24px; height: 24px; top: calc(10px + .5vw); }
		&__answer { margin: 5px 0 60px; max-width: 100%; }
	}
	@media (prefers-reduced-motion: reduce) {
		&__row, &__more { transition: none; }
	}
}
</style>
