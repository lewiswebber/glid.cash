export const faqCategories = [
	{
		category: 'About Glid',
		items: [
			{ question: 'What is Glid?', answer: 'Glid is an open-code, self-custody Bitcoin wallet for iPhone. We’re making a wallet that’s pleasant to open and easy to understand. Your keys stay on your phone, and nobody else holds your money.' },
			{ question: 'Is Glid available yet?', answer: 'Glid is in beta. You can install it through Apple’s TestFlight and use it with real bitcoin. It isn’t on the App Store yet, and we haven’t announced a release date.' },
			{ question: 'Which devices does Glid run on?', answer: 'iPhone, with iOS 26 or later. The beta is distributed through Apple’s TestFlight.' },
			{ question: 'Does Glid cost anything?', answer: 'No. The app is free and we don’t add a fee of our own to payments. The network fee you see before you send goes to the Bitcoin network, not to us.' }
		]
	},
	{
		category: 'The TestFlight Beta',
		items: [
			{ question: 'How can I try Glid?', answer: 'Use the TestFlight link below to join the Glid beta. It needs the free TestFlight app from Apple.' },
			{ question: 'Is the beta a real wallet?', answer: 'Yes. It uses the real Bitcoin network, so the bitcoin in it is real and a payment can’t be undone. This is a beta: it may have bugs, so only put in an amount you can afford to lose, and start with a small one.' },
			{ question: 'Can I send and receive bitcoin?', answer: 'Yes. Receive shows your address and a QR code. To send, paste an address or scan a QR code, choose an amount in bitcoin or your own currency, check the review and slide to send. You can save the people you pay as contacts, so you can pick a name instead of pasting an address. You approve every payment with Face ID, Touch ID or your PIN.' },
			{ question: 'Can I save contacts?', answer: 'Yes. A contact is a name saved against a Bitcoin address. Add one in Settings, or tick “Save to contacts” when you send to a new address. Your history then shows the name instead of the address. Contacts hold no keys, and if you use the iCloud backup they are kept in it, encrypted with the same password.' },
			{ question: 'Can I import my existing wallet?', answer: 'Yes. You can bring in a wallet with its 12 or 24 word recovery phrase, or bring your wallets and contacts back from a Glid backup in your iCloud. Glid checks the usual Bitcoin address types to find your funds. The first load of a wallet with a long history can take a minute or two. While Glid is in beta, we’d suggest trying it with a small amount first.' },
			{ question: 'What can’t the beta do?', answer: 'It sends and receives bitcoin on the Bitcoin network only. It has no history export, no payment requests, no way to speed up a stuck payment and no custom fees. The history shows the last six months of payments.' },
			{ question: 'Why does my balance sometimes show a note instead of an amount?', answer: 'Glid reads your balance from our own Bitcoin server, and from public servers if ours can’t answer. Any of them can be slow or busy at times. If it can’t reach any of them, it says so instead of showing zero, and it keeps trying. You can pull down on the home screen to try again. If a server says it is busy, wait a few minutes and try again.' }
		]
	},
	{
		category: 'Keys, Backup & Security',
		items: [
			{ question: 'Who holds my keys?', answer: 'You do. Your recovery phrase and keys are made and kept on your phone, in its secure Keychain, and are never sent to us. That also means we can’t recover or move your money for you.' },
			{ question: 'How do the PIN and Face ID work?', answer: 'You choose a PIN when you start, and can add Face ID or Touch ID. They lock the app and approve payments. Glid never sees your face or fingerprint. You choose how long the app can be left before it locks again, from immediately to 30 minutes, in Security settings.' },
			{ question: 'What if I forget my PIN?', answer: 'A forgotten PIN can’t be recovered. If Face ID or Touch ID is on, use it to open the app and change your PIN in Security settings. If not, delete Glid, install it again and import your wallet with your recovery phrase or your iCloud backup.' },
			{ question: 'How does the iCloud backup work?', answer: 'If you choose it, Glid makes one backup of all your wallets and your contacts. It is encrypted on your phone with a password only you know, then kept in your own iCloud. Neither we nor Apple can read it, not even the wallet names. The backup then keeps itself up to date, and you can restore it on another iPhone with the password.' },
			{ question: 'What if I forget my backup password or lose my recovery phrase?', answer: 'They can’t be recovered, by us or by anyone. Write your recovery phrase on paper and keep it somewhere safe and offline. Anyone who has it can take your bitcoin, so never share it or photograph it.' },
			{ question: 'What if I lose my phone?', answer: 'Your bitcoin isn’t on the phone, it’s on the Bitcoin network. Install Glid on a new iPhone and import your wallet with your recovery phrase or your iCloud backup. Without one of them, the money can’t be reached.' },
			{ question: 'Who can see what I do?', answer: 'To show your balance and send payments, Glid asks Bitcoin data servers about your wallet’s addresses. It first asks our own server, which keeps no request logs. If ours can’t answer, it uses public servers: currently mempool.space and Blockstream, with mempool.emzy.de, run by an independent operator, if both fail. Whichever server answers can see your phone’s IP address and the addresses it asks about. For the current bitcoin price it asks Kraken’s public price service first, which sees your phone’s IP address and nothing about your wallet. The Privacy Policy has the details.' }
		]
	},
	{
		category: 'Payments & Fees',
		items: [
			{ question: 'What are network fees?', answer: 'Every Bitcoin payment pays a small fee to the network. Glid shows it before you send. It asks fee estimates from two servers and uses the lower one, and keeps the fee on any payment to about one dollar at most, so a payment can sometimes take longer to confirm.' },
			{ question: 'Why is my payment pending?', answer: 'A payment is pending until it is included in a block, which usually takes a few minutes to an hour. It shows in your history straight away, and its balance is taken out as soon as it is sent.' }
		]
	},
	{
		category: 'Open Code',
		items: [
			{ question: 'Is Glid open-source?', answer: 'Glid is open-code: the code is public so anyone can read it, audit it and check how it handles keys. You can find it on GitHub at', link: { href: 'https://github.com/lewiswebber/glid', label: 'github.com/lewiswebber/glid' }, afterLink: '. The app is licensed under Creative Commons Attribution-NonCommercial 4.0, which allows reading, sharing and building on the code for non-commercial purposes with credit, but not selling it. That is why we say open-code rather than open-source.' },
			{ question: 'Can I use Glid’s code in my own project?', answer: 'For non-commercial projects, with credit, yes. You can’t sell it or use it in a paid product. The name “Glid” and the Glid logo aren’t part of the licence, so a fork needs its own name and logo.' }
		]
	},
	{
		category: 'Updates & Feedback',
		items: [
			{ question: 'How can I hear when Glid is on the App Store?', answer: 'Join the waitlist below and we’ll let you know when it’s ready.' },
			{ question: 'How can I share feedback?', answer: 'You can send feedback through TestFlight or email', link: { href: 'mailto:hello@stud.house', label: 'hello@stud.house' }, afterLink: '. Please don’t include your recovery phrase, private keys or other sensitive wallet information.' },
			{ question: 'Can I report a bug or suggest a change in the code?', answer: 'Yes. Issues and pull requests are welcome on GitHub at', link: { href: 'https://github.com/lewiswebber/glid', label: 'github.com/lewiswebber/glid' }, afterLink: '. For a security problem, please email us instead (see the next question).' },
			{ question: 'How do I report a security problem?', answer: 'Please email', link: { href: 'mailto:hello@stud.house', label: 'hello@stud.house' }, afterLink: ' privately, and give us a chance to fix it before sharing it. Don’t access anyone else’s wallet or data while looking into it.' }
		]
	}
]

// Additional support topics from the website copy, alongside the existing beta FAQs.
faqCategories[0].items.push(
	{ question: 'Do I need an account?', answer: 'No. There is no sign-up and no email address. Open the app and create a wallet.' },
	{ question: 'Which currencies can I use?', answer: 'US dollars, euros, pounds, Canadian dollars, Swiss francs, Australian dollars and yen, as well as bitcoin.' }
)
faqCategories[2].items.push(
	{ question: 'Where do I find my recovery phrase?', answer: 'Open the wallets list, tap the wallet and choose Show recovery phrase. Keep it private and offline. Neither Glid support nor anyone working with us will ever ask you to send it.' },
	{ question: 'Can I make a new backup if I forget the password?', answer: 'If you can still open your wallets on your phone, you can create a new backup. The forgotten password cannot be recovered. Your recovery phrase is a separate way to restore a wallet.' }
)
