export const siteUrl = 'https://glid.cash'
export const organizationId = `${siteUrl}/#organization`
export const websiteId = `${siteUrl}/#website`
export const appId = `${siteUrl}/#app`

// Shared by metadata and page schemas. Keep descriptions factual about the current build (a TestFlight beta of a real wallet).
export const seoPages = {
	'/': {
		title: 'Glid — Bitcoin Wallet for iPhone, Without the Noise',
		description: 'Bitcoin wallet for iPhone, without the noise. Calm, open-code and self-custody, with no sign-up, ads or tracking. Try the beta on TestFlight or join the waitlist.'
	},
	'/screens': {
		title: 'Glid Screens — iPhone Wallet Design & Flows',
		image: '/og-screens.jpg',
		imageAlt: 'Glid iPhone wallet screens',
		description: 'Explore Glid’s iPhone wallet screens with sample data. Browse themes, light and dark appearances, wallet setup, payments, contacts, iCloud backup and security flows.'
	},
	'/features': {
		title: 'Features — Glid Bitcoin Wallet',
		description: 'Explore Glid’s multiple wallets, themes, payments in your own currency, contacts, transaction history and encrypted iCloud backup for iPhone.'
	},
	'/security': {
		title: 'Security — Glid Bitcoin Wallet',
		description: 'How Glid protects your keys on iPhone, checks payments and encrypts your iCloud backup. Learn about privacy and inspect the open code.'
	},
	'/support': {
		title: 'Support — Glid Bitcoin Wallet',
		description: 'Answers about Glid, the self-custody Bitcoin wallet for iPhone: the TestFlight beta, keys and backup, fees, open code and how to share feedback.'
	},
	'/privacy': {
		title: 'Privacy Policy — Glid',
		description: 'How Glid handles information when you use our website, the Glid app (TestFlight beta) or contact us.'
	},
	'/terms': {
		title: 'Terms & Conditions — Glid',
		description: 'Terms for using the Glid website and the Glid iOS app beta (TestFlight), a self-custody Bitcoin wallet.'
	}
}

export const siteSchema = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'Organization',
			'@id': organizationId,
			name: 'STUD LONDON LTD',
			legalName: 'STUD LONDON LTD',
			url: 'https://stud.house/',
			email: 'hello@stud.house'
		},
		{
			'@type': 'WebSite',
			'@id': websiteId,
			url: `${siteUrl}/`,
			name: 'Glid',
			description: seoPages['/'].description,
			publisher: { '@id': organizationId },
			inLanguage: 'en-GB'
		}
	]
}

// Escape HTML delimiters so copy can never terminate a JSON-LD script element.
export const serializeSchema = schema => JSON.stringify(schema).replace(/</g, '\\u003c')

export function pageSchema(path, categories = []) {
	const page = seoPages[path]
	const url = `${siteUrl}${path}`
	const webpage = {
		'@type': path === '/support' ? 'FAQPage' : path === '/screens' ? 'CollectionPage' : 'WebPage',
		'@id': `${url}#webpage`,
		url,
		name: page.title,
		description: page.description,
		isPartOf: { '@id': websiteId },
		publisher: { '@id': organizationId },
		inLanguage: 'en-GB'
	}
	const graph = [webpage]
	if (path === '/') {
		webpage.mainEntity = { '@id': appId }
		graph.push({
			'@type': 'MobileApplication',
			'@id': appId,
			name: 'Glid',
			url,
			description: 'A calm, open-code, self-custody Bitcoin wallet for iPhone, without the noise. It is in beta on TestFlight and works with real bitcoin; only use an amount you can afford to lose.',
			operatingSystem: 'iOS',
			applicationCategory: 'FinanceApplication',
			image: `${siteUrl}/icon-512.png`,
			publisher: { '@id': organizationId },
			license: 'https://creativecommons.org/licenses/by-nc/4.0/'
		})
	}
	if (path === '/support') {
		webpage.mainEntity = categories.flatMap((category, categoryIndex) => category.items.map((faq, index) => ({
			'@type': 'Question',
			'@id': `${url}#faq-${categoryIndex}-${index}-question`,
			name: faq.question,
			acceptedAnswer: {
				'@type': 'Answer',
				text: faq.answer + (faq.link ? ` ${faq.link.label}${faq.afterLink || ''}` : '')
			}
		})))
	}
	return { '@context': 'https://schema.org', '@graph': graph }
}
