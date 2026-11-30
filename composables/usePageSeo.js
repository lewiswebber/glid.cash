import { siteUrl, seoPages, pageSchema, serializeSchema } from '~/utils/seo'

export function usePageSeo(path, categories = []) {
	const { title, description, image = '/og.jpg', imageAlt = 'Glid — Bitcoin wallet for iPhone' } = seoPages[path]
	useSeoMeta({
		title,
		description,
		ogTitle: title,
		ogImage: `${siteUrl}${image}`,
		ogImageAlt: imageAlt,
		ogDescription: description,
		ogUrl: `${siteUrl}${path}`,
		twitterTitle: title,
		twitterImage: `${siteUrl}${image}`,
		twitterImageAlt: imageAlt,
		twitterDescription: description
	})
	useHead({
		link: [{ rel: 'canonical', href: `${siteUrl}${path}` }],
		script: [{ key: 'page-schema', type: 'application/ld+json', innerHTML: serializeSchema(pageSchema(path, categories)) }]
	})
}
