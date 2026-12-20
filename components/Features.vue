<script setup>
const props = defineProps({
	contents: {
		type: Object,
		required: true
	}
})

// Desktop cards stack; mobile cards flow naturally to fit text and images.
const stack = { step: 5, itemHeight: 48, scrollHeight: 53, imageHeight: 45 }
const itemsStyle = computed(() => {
	const count = props.contents.contents.length
	return {
		'--stack-height-desktop': `${count * stack.scrollHeight}vw`,
		'--stack-image-height': `${stack.imageHeight}vw`,
		'--stack-bottom-desktop': `calc(var(--edge) / 2 + ${(count - 1) * stack.step + stack.itemHeight}vw)`
	}
})
const getItemStyle = index => ({
	'--stack-top-desktop': `calc(var(--edge) / 2 + ${index * stack.step}vw)`
})
</script>

<template>
	<section :id="contents.id" class="section features-section" :aria-labelledby="`${contents.id}-title`">
		<div class="features">
			<div class="features__title layout">
				<div class="layout__third monospace opacity__50">
					<span class="block">{{ contents.subtitle }}</span>
				</div>
				<div class="layout__second">
					<h2 :id="`${contents.id}-title`"><template v-for="(line, index) in contents.title.split('\n')" :key="index"><br v-if="index > 0">{{ line }}</template></h2>
				</div>
			</div>
			<div class="features__items" :style="itemsStyle">
				<article v-for="(content, index) in contents.contents" :id="`${contents.id}-${index + 1}`" :key="content.title" class="features__item" :style="getItemStyle(index)">
					<div class="layout">
						<div class="features__number layout__third monospace opacity__50">00{{ index + 1 }}</div>
						<div class="layout__second">
							<div class="features__text">
								<h3 class="text-lead">{{ content.title }}</h3>
								<div class="features__description monospace opacity__50">
									<p v-for="paragraph in content.paragraphs" :key="paragraph">{{ paragraph }}</p>
								</div>
							</div>
							<div class="features__image" :class="`gradient__${content.theme}`">
								<div class="features__phone">
									<img :src="content.image" :alt="content.alt ?? content.title" width="630" height="1368" loading="lazy" fetchpriority="low" decoding="async">
								</div>
							</div>
						</div>
					</div>
				</article>
			</div>
		</div>
		<div class="features__bottom-overlay" aria-hidden="true" />
	</section>
</template>

<style scoped lang="scss">
@use '~/assets/scss/variables' as *;

.features-section {
	padding-top: 0;
	background-color: var(--bgcolor);

	@media (max-width: $break-s) {
		// Clip the fixed gradient to this section as it enters and leaves the viewport.
		clip-path: inset(0);
	}
}

.features {
	&__bottom-overlay {
		display: none;

		@media (max-width: $break-s) {
			display: block;
			position: fixed;
			bottom: 0;
			left: 0;
			width: 100%;
			height: 20svh;
			opacity: 0;
			z-index: 10;
			background: linear-gradient(0deg, var(--bgcolor) 3%, transparent 100%);
			pointer-events: none;
		}
	}

	position: relative;
	padding-bottom: 1vw;
	&__title h2 {
		padding-bottom: 5vw;
		width: 100%;
		@media (max-width: $break-s) {
			margin-bottom: 40px;
		}
	}

	&__items {
		--stack-bottom: var(--stack-bottom-desktop);
		min-height: var(--stack-height-desktop);
		@media (max-width: $break-s) {
			min-height: 0;
		}
	}

	&__item {
		background: var(--bgcolor);
		border-top: 1px solid rgb(var(--foreground-rgb) / 20%);
		position: sticky;
		top: var(--stack-top-desktop);
		height: calc(var(--stack-bottom) - var(--stack-top-desktop));
		@media (max-width: $break-s) {
			position: relative;
			top: auto;
			height: auto;
			padding-bottom: 60px;
		}

		.layout {
			position: relative;
		}

		.layout__third {
			@media (max-width: $break-s) {
				position: absolute;
				right: 20px;
				width: auto;
			}
		}

		.layout__second {
			display: flex;
			justify-content: space-between;

			@media (max-width: $break-s) {
				flex-direction: column;
			}
		}
	}

	&__number {
		// Keep the current card's number below the pill without lowering its heading.
		padding-top: max(0px, calc(var(--edge) + max(4.08vw, 44px) + 1.2vw - var(--stack-top-desktop) - 1.5vw));

		@media (max-width: $break-s) {
			padding-top: 0;
		}
	}

	&__image {
		position: relative;
		width: 52.5%;
		flex-shrink: 0;
		height: var(--stack-image-height);
		border-radius: var(--radius-l);
		overflow: hidden;
		container-type: size;

		@media (max-width: $break-s) {
			width: 100%;
			height: auto;
			aspect-ratio: 7 / 9;
		}
	}

	&__phone {
		position: absolute;
		top: 11%;
		left: 50%;
		width: min(78%, calc(97cqh * 630 / 1368));
		aspect-ratio: 630 / 1368;
		transform: translateX(-50%);
		overflow: hidden;
		border-radius: 15% / 7%;
		isolation: isolate;

		@supports (corner-shape: squircle) {
			corner-shape: squircle;
			border-radius: 25% / 11.5%;
		}

		img {
			display: block;
			width: 100%;
			height: 100%;
			object-fit: cover;
		}
	}

	&__text {
		padding-bottom: 8vw;
		width: 42.5%;
		@media (max-width: $break-s) {
			width: 100%;
			padding-bottom: 24px;
		}

		h3 {
			margin-bottom: 3vw;
			@media (max-width: $break-s) {
				margin-bottom: 32px;
				padding-right: 40px;
			}
		}
	}

	&__description {
		width: 100%;
		p + p {
			margin-top: 1.2em;
		}

		@media (max-width: $break-s) {
			margin-top: 0;
		}
	}
}
</style>
