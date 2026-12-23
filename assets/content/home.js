// Copy adapted from assets/glid-overview.md. Images are temporary Stud placeholders.
export const features = {
	subtitle: '02 / Features',
	title: 'Your Bitcoin.Your wallets. Your way.',
	contents: [{
		title: 'Make it yours',
		paragraphs: [
			"Give each wallet its own colours and theme, carried through every screen of the app, so each one has a personality of its own. The more familiar your money feels, the easier it becomes to look after.",
			"Whether you’re putting bitcoin aside for the future or keeping some ready to spend, separate wallets give each part of your money a purpose. You can see what belongs where without having to keep track in your head."
		]
	}, {
		title: 'Every payment, in plain English',
		paragraphs: [
			"A payment should still make sense when you come back to it months later. Every transaction shows what it was worth in your currency on the day it happened, so you can recognise it when you look back.",
			"Save the people you pay as contacts, and their names appear in your history instead of long addresses. That same clarity carries through to getting paid: share a QR code or your address, and see the payment arrive in your history."
		]
	}, {
		title: 'Calm by design',
		paragraphs: [
			"Taking care of your own bitcoin can feel like a big step. Glid makes that first move easier to understand, with a straightforward backup experience and keys that stay on your phone, under your control.",
			"A PIN and Face ID keep the app locked, every payment needs your approval, and one encrypted iCloud backup for all your wallets and contacts means a lost phone doesn’t have to mean lost bitcoin."
		]
	}, {
		title: 'Free and open',
		paragraphs: [
			"When an app looks after something as personal as your money, you should be able to see how it works. Glid’s code is public, so anyone can examine how it handles keys and check the decisions behind it.",
			"That openness extends to the whole app on your phone. Everything from organising your wallets to sending and receiving bitcoin is free, with no fees of our own, and the code is open to read under a non-commercial licence."
		]
	}].map((item, index) => ({
		...item,
		image: `/img/features/culture${index + 1}.jpg`,
		alt: ''
	}))
}

// Design section: wallet overview followed by app screen recordings and their gradients.
// The first paragraph is the only one shown on mobile, so it carries the main point.
export const design = {
	subtitle: '02 / Design',
	slides: [{
		image: '/img/design/1.jpg',
		video: '/img/design/1.mp4',
		title: 'Calm by Design',
		paragraphs: [
			"Bitcoin without the noise. See your balance, send and receive, and get on with your day. A clear layout and plain language keep everyday money simple.",
			"Your balance takes centre stage, the essentials are within reach, and the details are there when you need them. Less to take in, more room to focus on what you came to do."
		],
		alt: 'Glid wallet overview with a clear balance, send and receive buttons, and recent transactions',
		theme: 'sunset'
	}, {
		image: '/img/design/2.jpg',
		video: '/img/design/2.mp4',
		title: 'Make it Yours',
		paragraphs: [
			"Give each wallet its own colours and theme, carried through every screen of the app, so each one has a personality of its own. The more familiar your money feels, the easier it becomes to look after.",
			"Whether you’re putting bitcoin aside for the future or keeping some ready to spend, separate wallets give each part of your money a purpose. You can see what belongs where without having to keep track in your head."
		],
		alt: 'Glid personal wallet, then choosing its colour theme',
		theme: 'sky'
	}, {
		image: '/img/design/3.jpg',
		video: '/img/design/3.mp4',
		title: 'Payments Made Simple',
		paragraphs: [
			"Paste an address or scan a QR code, choose how much, and you’re ready to go. Amounts show in your own currency, so you always know what you’re sending.",
			"Save the people you pay as contacts, then pick a name instead of pasting an address. A clear check comes before anything leaves your wallet, and afterwards the payment sits in your history under their name, with what it was worth on the day."
		],
		alt: 'Glid transactions list, then starting a payment by entering a Bitcoin address',
		theme: 'sunset'
	}, {
		image: '/img/design/4.jpg',
		video: '/img/design/4.mp4',
		title: 'Security Made Simple',
		paragraphs: [
			"Your bitcoin stays under your control. Keys stay on your phone, a PIN and Face ID protect access, and an encrypted iCloud backup helps you recover your wallets if you lose your phone.",
			"Every payment needs your approval. One backup covers all your wallets and contacts, protected with your own password, so looking after your bitcoin is easier to make part of everyday life."
		],
		alt: 'Glid wallet setup: choosing and confirming a PIN',
		theme: 'sky',
		appearance: 'light'
	}, {
		image: '/img/design/5.jpg',
		video: '/img/design/5.mp4',
		title: 'Free and Open',
		paragraphs: [
			"Free to use, with no fees of our own. Glid’s code is public under a non-commercial licence, so anyone can read it and see how the wallet works.",
			"From organising your wallets to sending and receiving bitcoin, the whole app is free. Bitcoin network fees still apply when you send, and Glid adds nothing on top."
		],
		alt: 'Glid savings wallet, then receiving bitcoin with a QR code and address',
		theme: 'forest'
	}]
}
