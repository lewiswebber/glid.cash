<script setup>
usePageSeo('/privacy')
</script>

<template>
	<div class="privacy">
		<SiteHeader />
		<main id="top">
			<div class="layout">
				<div class="layout__third" aria-hidden="true" />
				<article class="layout__second">
					<h1>Privacy Policy</h1>
					<p class="monospace opacity__50">Last updated: 23 December 2026</p>
					<p>
						Glid is provided by STUD LONDON LTD (“we”, “our”, or “us”). This policy covers
						glid.cash, the Glid iOS app, currently available as a beta through TestFlight, and
						communications with us. STUD LONDON LTD is responsible for the personal information
						we handle as described below.
					</p>

					<h2 class="monospace opacity__50">001. The Glid App</h2>
					<p>
						Glid is a self-custody Bitcoin wallet. In the beta it works with real bitcoin on the
						Bitcoin network. The app has no account and no login, and we do not run a server
						that holds your wallet, your keys or your balance. We do run a Bitcoin data server
						that the app reads from, described below. Your recovery phrase and keys are
						created and kept on your device, in the iOS Keychain, and are never sent to us. We
						cannot see your funds, move them, or recover them for you.
					</p>
					<p>
						The app does not include advertising or analytics SDKs. We do not receive your
						wallet names, recovery phrases, PINs, passwords, addresses, balances or transactions
						through the app. Please never send your recovery phrase to anyone, including us.
					</p>

					<h2 class="monospace opacity__50">002. Information on Your Device</h2>
					<p>
						The app saves on your device your wallets (their names, order and colours), your
						contacts (names you save against Bitcoin addresses), the
						balances and history it has read from the network, and your preferences, such as
						appearance, display currency and how long the app can be left before it locks. Your
						PIN is kept only as a salted hash in the Keychain, never as the PIN itself. If you
						turn on Face ID or Touch ID, iOS checks your face or fingerprint; Glid only learns
						whether it matched and never receives that data.
					</p>
					<p>
						If you use the QR scanner and grant camera permission, the app processes the camera
						feed on your device to read QR codes. It does not record or upload camera images.
						You can change camera permission in iOS Settings. Copy and paste actions use your
						device’s clipboard when you choose those actions; pasted information is not sent to
						us.
					</p>

					<h2 class="monospace opacity__50">003. The Bitcoin Network and Public Servers</h2>
					<p>
						To show your balance and history, estimate fees and send payments, the app contacts
						Bitcoin servers. First it asks a server we run ourselves, at chain.glid.cash. If that
						does not answer, it asks public servers run by other organisations: currently
						mempool.space and Blockstream, and, if both are busy or down, mempool.emzy.de, which
						is run by an independent operator. These servers receive your phone’s IP address and
						the wallet addresses and transactions it asks about, and a payment you send is
						passed to them to be broadcast.
					</p>
					<p>
						Our own server keeps no request logs: it does not record IP addresses, addresses
						asked about, or transactions. It does not link requests to you or to each other.
						To stop abuse it counts requests per IP address for a minute, in memory only, and
						discards the count; it also keeps totals of requests by response code, with no
						addresses or IPs, to check that it is healthy. Our hosting provider supplies the
						machine and network and has its own policies. The public servers are governed by
						their own privacy policies and may keep logs; we do not operate them and receive
						none of their information.
					</p>
					<p>
						For the current bitcoin price in your currency, the app first asks Kraken’s public
						price service, which receives your phone’s IP address and nothing about your wallet;
						if Kraken does not answer, it asks our own server and then mempool.space (or
						mempool.emzy.de). For what bitcoin was worth when each of your recent transactions
						happened, it asks our own server and then mempool.space (or mempool.emzy.de), which
						tells that service roughly when those transactions took place. Kraken’s privacy
						policy applies to its service. Bitcoin payments are also
						public by design: anyone can see them on the blockchain, without your name. We will update this policy before any change to how your information is handled.
					</p>

					<h2 class="monospace opacity__50">004. iCloud Backup</h2>
					<p>
						If you choose to turn on the iCloud backup, the app makes one backup of all your
						wallets (their recovery phrases, names and colours) and your contacts. It is
						encrypted on your device with a password you choose, before anything leaves your
						phone, and kept in your own iCloud (CloudKit’s private database for the Glid
						container). Without your password, neither we nor Apple can read it, and we cannot
						recover a forgotten password. Your phone keeps a key made from the password, never
						the password itself, in its Keychain so the backup can update itself.
					</p>
					<p>
						Apart from the encrypted contents, iCloud holds only when the backup was made and
						which Bitcoin network it is for. We have no access to your iCloud; Apple’s terms and
						privacy policy apply to that storage. Removing a wallet from the app does not
						remove it from the backup: you can delete it there, or turn the backup off, which
						deletes it, in the app under iCloud backup. Backups made by earlier beta versions,
						one for each wallet, also keep that wallet’s name and colours unencrypted beside the
						encrypted copy; they are listed under Older backups until you delete them.
					</p>
					<h2 class="monospace opacity__50">005. TestFlight</h2>
					<p>
						Apple automatically collects crash logs and beta usage information and shares them
						with us through TestFlight. This includes information about app installs, sessions,
						your device, operating system, and app version. Depending on how you join the beta,
						we may also see your name and email address; these are not shown to us when you join
						only through a public invitation link. Feedback you submit, including comments and
						screenshots, is also shared with us and may include your contact details.
					</p>
					<p>
						We use this information to investigate problems and improve Glid. We do not share
						TestFlight testing data with third parties. Apple handles information under its own
						<a href="https://www.apple.com/legal/privacy/data/en/test-flight/" target="_blank"
						rel="noopener noreferrer">TestFlight privacy notice</a>, which explains its
						collection and retention practices.
					</p>

					<h2 class="monospace opacity__50">006. Website and Contact Information</h2>
					<p>
						Our hosting provider may process technical information, including your IP address,
						to deliver and secure this website. Optional website analytics, managed through
						Google Tag Manager, load only after you accept analytics cookies. They may process
						your IP address, browser and device type, and pages visited. Declining or closing
						the notice leaves optional tracking off. Use Cookies in the footer to change your
						choice or withdraw consent at any time.
					</p>
					<p>
						We store your cookie choice in local storage for six months. We also use local
						storage to remember appearance preferences you choose. This website storage and
						tracking are separate from the app, which has no analytics SDKs.
					</p>
					<p>
						If you email us, we receive your email address and the information you include. We
						use this to respond to enquiries and support requests. Please avoid including your
						recovery phrase or other sensitive wallet information in emails, screenshots, or
						TestFlight feedback.
					</p>
					<p>
						If you join the waitlist on the website, we receive your email address and store it
						in Notion, which we use to keep the list. We use it only to tell you about Glid,
						such as when it launches on the App Store, and you can ask us to remove it at any
						time.
					</p>

					<h2 class="monospace opacity__50">007. How We Use and Share Information</h2>
					<p>
						We use information to operate and secure the website, respond to messages, tell
						waitlist members when Glid is ready, understand website usage, and improve the app
						using beta feedback. Where applicable, we rely on our legitimate interests in
						maintaining and improving Glid and responding to enquiries, consent where required,
						and compliance with legal obligations.
					</p>
					<p>
						We do not sell personal information. Website hosting, email, analytics, and sign-up
						list (Notion) providers may process website, sign-up, or correspondence data to
						provide their services. We may disclose information where required by law. The
						TestFlight information described above is subject to Apple’s restrictions on
						sharing.
					</p>

					<h2 class="monospace opacity__50">008. Retention, Removal and Security</h2>
					<p>
						We keep waitlist emails until you ask us to remove them or the waitlist closes. We
						keep correspondence and any beta feedback or diagnostic information we retain only
						as long as needed to respond to you, investigate issues, improve the beta, or meet
						legal obligations. Apple controls retention within its TestFlight service. You can
						contact us to request deletion of information we hold about you.
					</p>
					<p>
						Deleting the app removes its settings and saved wallet records from your device, but
						iOS may keep a wallet’s keys in the Keychain, so a reinstalled Glid can offer to
						bring those wallets back. To remove them for good, remove the wallet in the app, or
						use Settings, Wallets on this phone. Deleting the app does
						not delete information already shared through TestFlight or email, or any iCloud
						backup. No method of electronic storage or internet transmission is completely
						secure.
					</p>

					<h2 class="monospace opacity__50">009. External Services</h2>
					<p>
						If you choose to open an external link, including a transaction link to
						mempool.space, that service receives the information needed to load the page, such
						as your IP address and the transaction identifier in the link. Its own privacy
						policy applies. We do not control the privacy practices of external websites or of
						Apple’s services.
					</p>

					<h2 class="monospace opacity__50">010. Your Rights</h2>
					<p>
						Depending on applicable law, you may have rights to access, correct, or delete your
						personal information, restrict or object to its use, or request a portable copy.
						Where processing relies on consent, you may withdraw it. Contact us below to make a
						request, including for TestFlight information available to us. We cannot retrieve
						information that stays solely on your device, or in your iCloud.
					</p>
					<p>
						You may also complain to your local data protection authority. In the UK, this is
						the <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener
						noreferrer">Information Commissioner’s Office (ICO)</a>.
					</p>

					<h2 class="monospace opacity__50">011. Changes to This Policy</h2>
					<p>
						This policy describes the current website and the Glid beta on TestFlight. We will
						update it as Glid develops, including before introducing features that change how
						personal information is handled, such as new servers or the App Store
						release. The date above indicates the latest update.
					</p>

					<h2 class="monospace opacity__50">012. Contact</h2>
					<p>
						For privacy questions or requests, contact STUD LONDON LTD at <a
						href="mailto:hello@stud.house">hello@stud.house</a>.
					</p>
				</article>
			</div>
			<Waitlist />
		</main>
		<SiteFooter />
	</div>
</template>

<style scoped lang="scss">
@use '~/assets/scss/variables' as *;

.privacy {
	article {
		color: var(--grey);
		padding: 10vw 0 10vw;
		line-height: 1.5;
	}

	article h1 {
		color: var(--primarycolor);
		margin-bottom: 32px;
	}

	article h2 {
		color: var(--primarycolor);
		margin: 48px 0 16px;
	}

	article p {
		max-width: 40vw;
		margin-bottom: 24px;
	}

	article a {
		text-decoration: underline;
		text-underline-offset: .2em;
		overflow-wrap: anywhere;
	}

	@media (max-width: $break-s) {
		article {
			padding: 20svh 0 10svh;
		}

		article p {
			max-width: 100%;
		}
	}
}
</style>
