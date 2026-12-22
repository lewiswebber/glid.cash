<script setup>
import { GITHUB_URL } from '~/assets/content/links'

usePageSeo('/security')
</script>

<template>
	<div class="security-page">
		<SiteHeader />
		<main id="top">
			<div class="security-page__intro layout">
				<h1 class="layout__third monospace opacity__50">Security</h1>
				<div class="layout__second">
					<p class="text-large">Only you control your bitcoin. Here’s how Glid protects your keys, your payments and your backup, in plain words first.</p>
				</div>
			</div>
			<section class="security-page__section layout" aria-labelledby="security-section-1">
				<h2 id="security-section-1" class="layout__third monospace">001. At a Glance</h2>
				<div class="security-page__content layout__second">
					<ul class="security-page__glance">
						<li>Your keys are created and kept on your iPhone.</li>
						<li>Glid has no accounts and cannot move or freeze your funds.</li>
						<li>You approve every payment with Face ID, Touch ID or your PIN.</li>
						<li>Your optional backup is encrypted on your phone before it reaches iCloud.</li>
						<li>The code is public for anyone to inspect.</li>
					</ul>
				</div>
			</section>
			<section class="security-page__section layout" aria-labelledby="security-section-2">
				<h2 id="security-section-2" class="layout__third monospace">002. Keys Under Your Control</h2>
				<div class="security-page__content layout__second">
					<p>A wallet is, at heart, a set of keys. Whoever holds them controls the money. When you create a wallet, your iPhone generates a 12-word recovery phrase and saves it in the iOS Keychain, Apple’s secure storage.</p>
					<p>That Keychain item is available only while the phone is unlocked, on that device. It does not sync to other devices or go into an ordinary device backup. If you choose Glid’s iCloud backup, a separately encrypted copy is made with your own password.</p>
					<p>Day to day, Glid works from public keys, which can show your balance and receive payments but cannot spend anything. The recovery phrase is accessed when needed for an authorised action, such as signing a payment, viewing it or creating your encrypted backup.</p>
					<p class="security-page__detail"><strong>The detail.</strong> Glid uses BIP39 recovery phrases and BIP32 key derivation. New wallets use native SegWit (BIP84); import also checks legacy (BIP44), nested SegWit (BIP49) and Taproot (BIP86). The wallet engine is BDK, the Bitcoin Dev Kit. Keychain items use <code>kSecAttrAccessibleWhenUnlockedThisDeviceOnly</code>.</p>
				</div>
			</section>
			<section class="security-page__section layout" aria-labelledby="security-section-3">
				<h2 id="security-section-3" class="layout__third monospace">003. Locked, and Double-Checked</h2>
				<div class="security-page__content layout__second">
					<p>Your PIN, with optional Face ID or Touch ID, opens Glid and approves payments. Your iPhone checks your face or fingerprint; Glid receives only the result. Choose how soon the app locks after you leave it, from immediately to 30 minutes.</p>
					<p>When Glid goes to the background, or is locked, it hides your wallets and balances, so they are not shown in the app switcher. Before signing a payment, it checks the destination and amount against the review you confirmed.</p>
					<p>Network fees are capped at 1% of the amount you send, between one and five US dollars, and a payment whose fee would exceed the amount it sends is declined. A lower fee can mean a longer wait for confirmation, and the review marks a payment that will be slow.</p>
					<p class="security-page__detail"><strong>The detail.</strong> The PIN itself is not stored. A salted PBKDF2 hash is kept in the Keychain. Repeated wrong attempts introduce an increasing wait, which survives quitting and relaunching the app.</p>
				</div>
			</section>
			<section class="security-page__section layout" aria-labelledby="security-section-4">
				<h2 id="security-section-4" class="layout__third monospace">004. A Backup Only You Can Open</h2>
				<div class="security-page__content layout__second">
					<p>Glid can keep all your wallets and contacts in one encrypted backup in your own iCloud. You choose the password; we cannot read it or reset it for you.</p>
					<ol>
						<li>Your iPhone derives an encryption key from your password.</li>
						<li>It encrypts your wallets and contacts locally, before uploading anything.</li>
						<li>The encrypted file is saved to your private iCloud storage. Wallet names are encrypted too.</li>
						<li>To keep the backup up to date, your phone stores the derived key, not the password, in its device-only Keychain.</li>
					</ol>
					<p>To restore on a new iPhone, you need access to your iCloud and the backup password. Your recovery phrase is a separate way back to a wallet. Keep it somewhere safe and offline, and never send it to anyone, including us.</p>
					<p class="security-page__detail"><strong>The detail.</strong> The backup uses Argon2id through libsodium, with 256 MiB of memory, and ChaCha20-Poly1305 authenticated encryption. Every save uses a fresh random nonce. It is stored in CloudKit’s private database.</p>
				</div>
			</section>
			<section class="security-page__section layout" aria-labelledby="security-section-5">
				<h2 id="security-section-5" class="layout__third monospace">005. Privacy, in Plain Words</h2>
				<div class="security-page__content layout__second">
					<p>The app has no sign-up, advertising or analytics SDKs. Reading a balance and broadcasting a payment still requires contact with Bitcoin data servers.</p>
					<p>Glid first asks our own server at chain.glid.cash. If it cannot answer, the app uses public servers, currently mempool.space and Blockstream, with mempool.emzy.de as a further fallback. These services receive your IP address and the wallet addresses or transactions being queried. For the current price of bitcoin the app asks Kraken’s public price service first, which sees only your IP address, not your wallet.</p>
					<p>Our server keeps no request logs. It uses short-lived, in-memory counts to limit abuse, and anonymous response totals to monitor its health. Third-party servers have their own privacy policies. Bitcoin transactions are public on the blockchain.</p>
					<p>TestFlight also shares beta usage and crash information with us. For the full picture, including price lookups, iCloud and website analytics, read the <NuxtLink to="/privacy">Privacy Policy</NuxtLink>.</p>
				</div>
			</section>
			<section class="security-page__section layout" aria-labelledby="security-section-6">
				<h2 id="security-section-6" class="layout__third monospace">006. Open Code</h2>
				<div class="security-page__content layout__second">
					<p>You should be able to see how an app handles something as personal as your money. Glid’s code is public on GitHub, including the wallet, backup and payment handling. You can read it, run its tests and inspect the security notes.</p>
					<p>Glid uses Creative Commons Attribution-NonCommercial 4.0: you can learn from it, share it and build on it for non-commercial purposes, with credit. That is why we say open-code. The Glid name and logo are not included in the licence.</p>
					<p>Public code is not the same as an independent security audit. Glid has not had a third-party audit and remains in beta.</p>
					<p><a :href="GITHUB_URL" target="_blank" rel="noopener noreferrer">View the code on GitHub →</a></p>
				</div>
			</section>
			<section class="security-page__section layout" aria-labelledby="security-section-7">
				<h2 id="security-section-7" class="layout__third monospace">007. Found a Problem?</h2>
				<div class="security-page__content layout__second">
					<p>Email <a href="mailto:hello@stud.house">hello@stud.house</a> privately and give us time to investigate before sharing it publicly. Please do not access anyone else’s wallet or data, or include recovery phrases, PINs or backup passwords in your report.</p>
					<p>For everyday questions, visit <NuxtLink to="/support">Support</NuxtLink>. To see how the app feels to use, explore <NuxtLink to="/features">Features</NuxtLink>.</p>
				</div>
			</section>
			<Waitlist />
		</main>
		<SiteFooter />
	</div>
</template>

<style scoped lang="scss">
@use '~/assets/scss/variables' as *;

.security-page {
	main { padding-top: 13vw; }

	&__intro {
		color: var(--grey);
		padding-bottom: 5vw;
		.text-large { max-width: 44.75vw; }
	}

	&__section {
		position: relative;
		padding-top: 2vw;
		padding-bottom: 3vw;

		&::before {
			content: '';
			position: absolute;
			top: 0;
			left: 3vw;
			right: 3vw;
			border-top: 1px solid rgb(var(--foreground-rgb) / 50%);
		}

		h2 { color: var(--primarycolor); padding-right: 2vw; }
	}

	&__content {
		color: var(--grey);
		line-height: 1.5;
		p, ul, ol { max-width: 44.75vw; margin-bottom: 24px; }
		> :last-child { margin-bottom: 0; }
		ul, ol { padding-left: 1.4em; }
		li + li { margin-top: .75em; }
		a { text-decoration: underline; text-underline-offset: .2em; overflow-wrap: anywhere; }
		code { overflow-wrap: anywhere; font-size: .9em; }
	}

	&__content &__glance {
		list-style: none;
		padding-left: 0;

		li { padding: .75em 0; }
		li:first-child { padding-top: 0; }
		li:not(:last-child) { border-bottom: 1px solid rgb(var(--foreground-rgb) / 50%); }
		li + li { margin-top: 0; }
	}

	&__detail { padding-left: 1.2vw; border-left: 1px solid rgb(var(--foreground-rgb) / 20%); }

	@media (min-width: ($break-s + 1px)) {
		&__content &__glance li { padding-bottom: .4em; }
		&__content &__glance li + li { padding-top: .4em; }
	}

	@media (max-width: $break-s) {
		main { padding-top: calc(90px + env(safe-area-inset-top)); }
		&__intro {
			padding-bottom: 48px;
			.text-large { max-width: 100%; }
		}
		&__section {
			padding-top: 24px;
			padding-bottom: 40px;
			&::before { left: 20px; right: 20px; }
			h2 { padding-right: 0; padding-bottom: 24px; }
		}
		&__content {
			p, ul, ol { max-width: 100%; }
		}
		&__detail { padding-left: 16px; }
	}
}
</style>
