import { siteUrl, seoPages, siteSchema, serializeSchema } from './utils/seo'

const { title, description } = seoPages['/']
// Match stud.house: production tracking by default, with an explicit override.
const enableGtag = process.env.NUXT_PUBLIC_ENABLE_GTAG
	? process.env.NUXT_PUBLIC_ENABLE_GTAG === 'true'
	: process.env.NODE_ENV === 'production'

export default defineNuxtConfig({
	compatibilityDate: '2025-07-15',
	devtools: {
		enabled: false
	},
	devServer: {
		host: '0.0.0.0',
		port: 3000
	},
	css: ['lenis/dist/lenis.css', '~/assets/scss/main.scss'],
	runtimeConfig: {
		// Server only, for the email sign-up (server/api/waitlist.post.ts). Set with
		// NUXT_NOTION_TOKEN and NUXT_NOTION_DATABASE_ID in the host's environment.
		notionToken: '',
		notionDatabaseId: '',
		public: {
			siteUrl
		}
	},
	app: {
		head: {
			htmlAttrs: {
				lang: 'en'
			},
			charset: 'utf-8',
			viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
			title,
			meta: [{
				name: 'robots',
				content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
			}, {
				name: 'description',
				content: description
			}, {
				name: 'theme-color',
				content: '#7c7c7c'
			}, {
				name: 'color-scheme',
				content: 'light dark'
			}, {
				name: 'apple-mobile-web-app-title',
				content: 'Glid'
			}, {
				name: 'format-detection',
				content: 'telephone=no'
			}, {
				property: 'og:type',
				content: 'website'
			}, {
				property: 'og:site_name',
				content: 'Glid'
			}, {
				property: 'og:title',
				content: title
			}, {
				property: 'og:description',
				content: description
			}, {
				property: 'og:url',
				content: siteUrl
			}, {
				property: 'og:image',
				content: `${siteUrl}/og.jpg`
			}, {
				property: 'og:image:width',
				content: '1200'
			}, {
				property: 'og:image:height',
				content: '630'
			}, {
				property: 'og:image:alt',
				content: 'Glid'
			}, {
				property: 'og:locale',
				content: 'en_GB'
			}, {
				name: 'twitter:card',
				content: 'summary_large_image'
			}, {
				name: 'twitter:title',
				content: title
			}, {
				name: 'twitter:description',
				content: description
			}, {
				name: 'twitter:image',
				content: `${siteUrl}/og.jpg`
			}, {
				name: 'twitter:image:alt',
				content: 'Glid — Bitcoin wallet for iPhone'
			}],
			link: [{
				rel: 'canonical',
				href: `${siteUrl}/`
			}, {
				rel: 'icon',
				href: '/favicon.ico',
				sizes: '48x48'
			}, {
				rel: 'icon',
				href: '/favicon.svg',
				type: 'image/svg+xml'
			}, {
				rel: 'apple-touch-icon',
				href: '/apple-touch-icon.png'
			}, {
				rel: 'manifest',
				href: '/site.webmanifest'
			}],
			script: [
				{
					key: 'site-appearance-init',
					tagPriority: 'critical',
					innerHTML: "try{var mode=localStorage.getItem('glid-site-appearance');document.documentElement.dataset.appearance=['light','dark'].includes(mode)?mode:'auto'}catch(e){}"
				},
				...(enableGtag ? [{
					key: 'google-tag-init',
					tagPriority: 10,
					innerHTML: "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());"
				}, {
					key: 'google-tag-loader',
					tagPriority: 11,
					async: true,
					src: 'https://www.googletagmanager.com/gtm.js?id=GTM-NLQTRHVK'
				}] : []),
				{
					key: 'site-schema',
					type: 'application/ld+json',
					innerHTML: serializeSchema(siteSchema)
				}
			]
		}
	},
	routeRules: {
		'/faqs': { redirect: { to: '/support', statusCode: 301 } },
		'/preview-engine': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
		'/preview-engine/**': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
		'/api/**': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } }
	},
	nitro: {
		prerender: {
			routes: Object.keys(seoPages)
		}
	}
})
