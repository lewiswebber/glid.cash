export const faqCategories = [
	{
		category: 'About Glid',
		items: [
			{ question: 'What is Glid?', answer: 'Glid is an open-code, self-custody Bitcoin wallet being built for iPhone. We’re making a wallet that’s pleasant to open and easy to understand. It is still in early development.' },
			{ question: 'Is Glid available yet?', answer: 'You can explore an early interface prototype through TestFlight. The working wallet is still in development, and we haven’t announced a release date.' },
			{ question: 'Which devices is Glid being built for?', answer: 'Glid is being built for iPhone. The current prototype is distributed through Apple’s TestFlight.' }
		]
	},
	{
		category: 'The TestFlight Beta',
		items: [
			{ question: 'How can I try Glid?', answer: 'Use the TestFlight link in the navigation to join the Glid beta. The current build lets you explore the interface using sample data.' },
			{ question: 'Can I send or receive bitcoin in the beta?', answer: 'No. The current build is an interface prototype. Wallets, balances, transactions, prices and fees are sample data. It does not connect to the Bitcoin network or send real transactions. Do not send funds to any address shown in the prototype.' },
			{ question: 'Can I import my existing wallet?', answer: 'The creation, import and backup screens are demonstrations. They do not currently provide working wallet storage or recovery. Use sample information only, and never enter a real recovery phrase, private key or password.' },
			{ question: 'Are PIN and Face ID working security features?', answer: 'Not in the current prototype. These screens demonstrate the intended experience and do not yet provide working wallet security.' }
		]
	},
	{
		category: 'Updates & Feedback',
		items: [
			{ question: 'How can I hear when Glid is ready?', answer: 'Join the waitlist below and we’ll let you know when Glid is ready.' },
			{ question: 'How can I share feedback?', answer: 'You can send feedback through TestFlight or email', link: { href: 'mailto:wbbr.co@gmail.com', label: 'wbbr.co@gmail.com' }, afterLink: '. Please don’t include real recovery phrases, private keys or other sensitive wallet information.' }
		]
	}
]
