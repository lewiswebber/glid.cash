export const siteUrl = 'https://glid.cash'
export const organizationId = `${siteUrl}/#organization`
export const websiteId = `${siteUrl}/#website`
export const appId = `${siteUrl}/#app`

// Shared by metadata and page schemas. Keep descriptions factual about the current build (a TestFlight beta of a real wallet).
export const seoPages = {
	'/': {
		title: 'Glid — Self-custody Bitcoin Wallet for iPhone',
		description: 'Glid is an open-code, self-custody Bitcoin wallet for iPhone. Try the beta on TestFlight with real bitcoin, or join the waitlist for the App Store.'
	},
	'/screens': {
		title: 'Glid Screens — iPhone Wallet Design & Flows',
		image: '/og-screens.jpg',
		imageAlt: 'Glid iPhone wallet screens',
		description: 'Explore Glid’s iPhone wallet screens with sample data. Browse themes, light and dark appearances, wallet setup, payments, contacts, iCloud backup and security flows.'
	},
	'/faqs': {
		title: 'Glid FAQs — Bitcoin Wallet & TestFlight Beta',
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
		'@type': path === '/faqs' ? 'FAQPage' : path === '/screens' ? 'CollectionPage' : 'WebPage',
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
			description: 'An open-code, self-custody Bitcoin wallet for iPhone. It is in beta on TestFlight and works with real bitcoin; only use an amount you can afford to lose.',
			operatingSystem: 'iOS',
			applicationCategory: 'FinanceApplication',
			image: `${siteUrl}/icon-512.png`,
			publisher: { '@id': organizationId },
			license: 'https://creativecommons.org/licenses/by-nc/4.0/'
		})
	}
	if (path === '/faqs') {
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
