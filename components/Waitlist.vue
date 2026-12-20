<script setup>
import { TESTFLIGHT_URL, GITHUB_URL } from '~/assets/content/links'

const props = defineProps({ animate: { type: Boolean, default: true } })
const section = ref(null)
const { $initHomeAnimations } = useNuxtApp()
let cleanup
onMounted(() => {
	if (props.animate) cleanup = $initHomeAnimations?.(section.value)
})
onBeforeUnmount(() => cleanup?.())

// Waitlist sign-up, sent to server/api/waitlist.post.ts (which adds it to Notion).
const email = ref('')
const website = ref('') // hidden field that only bots fill in
const status = ref('idle') // idle | sending | done | error
const message = ref('')

async function subscribe() {
	if (status.value === 'sending') return
	status.value = 'sending'
	message.value = ''
	try {
		await $fetch('/api/waitlist', { method: 'POST', body: { email: email.value, website: website.value } })
		status.value = 'done'
		message.value = 'You’re on the waitlist. We’ll let you know when Glid is on the App Store.'
		email.value = ''
	} catch (error) {
		status.value = 'error'
		message.value = error?.data?.statusMessage || 'Something went wrong. Please try again later.'
	}
}
</script>

<template>
	<section ref="section" class="section section__grey" aria-labelledby="waitlist-title">
		<div class="contact" id="waitlist">
			<div class="layout">
				<div class="layout__third monospace opacity__50">
					<span class="block" data-splitting effect__titleRandom>03 / Waitlist</span>
				</div>
				<div class="contact__content layout__second" effect__textFade>
					<h2 id="waitlist-title" class="contact__title text-title" data-splitting>Glid is in Beta.</h2>
					<p class="text-large" data-splitting>Most Bitcoin wallets are cold and technical, built for experts. So many people leave their bitcoin on exchanges, because holding it themselves feels risky and confusing. We’re making Glid to close that gap, with a wallet that’s pleasant to open and easy to understand.</p>
					<p class="contact__highlight text-large" data-splitting>Join the waitlist and we’ll let you know as soon as it’s on the App Store.</p>
					<form class="contact__form" effect__fadeItem @submit.prevent="subscribe">
						<label for="waitlist-email" class="contact__hidden">Email address</label>
						<input id="waitlist-email" v-model="email" class="contact__input text-large" type="email" name="email" placeholder="Enter your email" autocomplete="email" required :disabled="status === 'sending'">
						<input v-model="website" class="contact__hidden" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
						<button class="contact__submit monospace" type="submit" :disabled="status === 'sending'">{{ status === 'sending' ? 'Joining…' : 'Join the waitlist' }}</button>
					</form>
					<p class="contact__message monospace" :class="`contact__message--${status}`" role="status">{{ message }}</p>
					<p class="text-large" data-splitting>In the meantime, you can try the beta through Apple’s TestFlight. It’s a real wallet using real bitcoin, so please only use an amount you can afford to lose. If you have a question or just want to say hello, get in touch.</p>
					<div class="contact__action">
						<a :href="TESTFLIGHT_URL" class="contact__link text-large hover_effect" effect__fadeItem target="_blank" rel="noopener"><span>Join the Glid beta (TestFlight)</span></a>
						<a :href="GITHUB_URL" class="contact__link text-large hover_effect" effect__fadeItem target="_blank" rel="noopener"><span>View the code on GitHub</span></a>
							<a href="/screens" class="contact__link text-large hover_effect" effect__fadeItem><span>View all Screens</span></a>
						<a href="https://www.instagram.com/glid.cash/" class="contact__link text-large hover_effect" effect__fadeItem target="_blank" rel="noopener"><span>Instagram</span></a>
						<a href="mailto:hello@stud.house" class="contact__link text-large hover_effect" effect__fadeItem><span>Get in touch</span></a>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>

<style scoped lang="scss">
@use '~/assets/scss/variables' as *;

/* Same rhythm as the intro: 745px column, 90px title gap (Figma 1665 frame). */
.contact {
	// Keep the column's grid position; cap the measure of its text.
	&__content > * {
		max-width: 44.75vw;

		@media (max-width: $break-s) {
			max-width: none;
		}
	}

	&__title {
		margin-bottom: 5.4vw;
		color: var(--primarycolor);

		@media (max-width: $break-s) {
			margin-bottom: 40px;
		}
	}

	&__content p.text-large {
		margin-bottom: 1em;
	}

	&__highlight {
		color: var(--primarycolor);
	}

	// One link per line under the copy.
	&__action {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: .5em;
	}

	// Email field and button on one underlined line.
	&__form {
		display: flex;
		align-items: center;
		gap: 1em;
		margin-top: 1em;
		border-bottom: 1px solid rgb(var(--foreground-rgb) / 30%);
		transition: border-color .2s;

		&:focus-within {
			border-color: var(--primarycolor);
		}
	}

	&__input {
		flex: 1;
		min-width: 0;
		padding: .3em 0;
		border: 0;
		border-radius: 0;
		background: none;
		color: var(--primarycolor);
		font-family: inherit;
		outline: none;

		&::placeholder {
			color: rgb(var(--foreground-rgb) / 40%);
		}
	}

	&__submit {
		flex-shrink: 0;
		padding: .6em 0;
		border: 0;
		background: none;
		color: var(--primarycolor);
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: .3em;
		cursor: pointer;

		&:disabled {
			opacity: .5;
			cursor: default;
		}
	}

	// Reserves its line so the copy below doesn't jump when a message appears.
	&__message {
		min-height: 1.5em;
		margin: .8em 0 2em;
		color: var(--grey);

		&--done {
			color: var(--success);
		}

		&--error {
			color: var(--error);
		}
	}

	&__hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	&__link {
		color: var(--primarycolor);
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: .15em;
	}
}
</style>
