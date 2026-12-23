<script setup>
// Temporary design preview: set to false to respect saved dismissal on page load.
const previewNotice = false
const { visible, initialize, choose, open } = useCookieConsent()
const { $initHomeAnimations } = useNuxtApp()
const initialized = useState('cookie-notice-initialized', () => false)
const notice = ref(null)
let cleanupAnimations

watch(notice, element => {
	cleanupAnimations?.()
	cleanupAnimations = element ? $initHomeAnimations?.(element) : undefined
}, { flush: 'post' })
onMounted(() => {
	if (!initialized.value) {
		initialize()
		if (previewNotice) open()
		initialized.value = true
	}
})
onBeforeUnmount(() => cleanupAnimations?.())
</script>

<template>
	<Transition name="cookie-notice">
		<section v-if="visible" ref="notice" data-animation-scope class="cookie-notice monospace" aria-label="Cookie preferences" @keydown.esc="choose('declined')">
			<p class="cookie-notice__desktop-copy">This website uses cookies</p>
			<p class="cookie-notice__mobile-copy">We use cookies</p>
			<div class="cookie-notice__actions">
				<button type="button" class="hover_effect" @click="choose('accepted')"><span>Accept</span></button>
				<button type="button" class="hover_effect" @click="choose('declined')"><span>Reject</span></button>
			</div>
			<button class="cookie-notice__close" type="button" aria-label="Close and decline analytics cookies" @click="choose('declined')">
				<img src="/img/plus.svg" width="24" height="24" alt="">
			</button>
		</section>
	</Transition>
</template>

<style scoped lang="scss">
@use '~/assets/scss/variables' as *;
.cookie-notice {
	position: relative;
	flex-shrink: 0;
	display: flex;
	flex-direction: column;
	justify-content: center;
	height: var(--header-pill-height);
	box-sizing: border-box;
	padding: 0 72px 0 1.92vw;
	border-radius: var(--radius);
	background: var(--nav-background);
	pointer-events: auto;
	color: #fff;
	-webkit-backdrop-filter: blur(2.8vw);
	backdrop-filter: blur(2.8vw);
	font-size: clamp(10px, .8vw, 12px);
	line-height: 1.6;

	p { margin: 0; padding: 0; white-space: nowrap; }
	&__mobile-copy { display: none; }
	button { font: inherit; color: inherit; cursor: pointer; }
	button:focus-visible, a:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
	&__close {
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
		right: 6px;
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border: 0;
		background: transparent;
		img {
			display: block;
			width: calc(var(--plus-mark-size) * .8);
			height: calc(var(--plus-mark-size) * .8);
			transform: rotate(45deg);
		}
	}
	&__actions {
		display: flex;
		align-items: center;
		gap: 18px;
		button, a {
			display: inline-block;
			padding: 0;
			border: 0;
			background: transparent;
			text-transform: uppercase;
			text-decoration: underline;
			text-underline-offset: 3px;
		}
	}
	@media (max-width: $break-s) {
		position: fixed;
		left: var(--edge);
		right: var(--edge);
		bottom: calc(var(--edge) + env(safe-area-inset-bottom));
		width: auto;
		height: var(--mobile-cookie-bar-height);
		flex-direction: row;
		align-items: center;
		justify-content: flex-start;
		gap: 10px;
		padding: 0 54px 0 14px;
		border-radius: 10px;
		font-size: clamp(10px, 2.95vw, 12px);
		.cookie-notice__desktop-copy { display: none; }
		.cookie-notice__mobile-copy { display: block; }
		.cookie-notice__actions {
			margin-left: auto;
			gap: 12px;
			white-space: nowrap;
		}
		-webkit-backdrop-filter: blur(24px);
		backdrop-filter: blur(24px);
	}
	&-enter-active, &-leave-active { transition: opacity .3s ease, transform .3s ease; }
	&-enter-from, &-leave-to { opacity: 0; transform: translateY(12px); }
}
@media (prefers-reduced-motion: reduce) {
	.cookie-notice-enter-active, .cookie-notice-leave-active { transition: none; }
}
@media print { .cookie-notice { display: none; } }
</style>
