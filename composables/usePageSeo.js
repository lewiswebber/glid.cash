import { siteUrl, seoPages, pageSchema, serializeSchema } from '~/utils/seo'

export function usePageSeo(path, categories = []) {
	const { title, description } = seoPages[path]
	useSeoMeta({
		title,
		description,
		ogTitle: title,
		ogDescription: description,
		ogUrl: `${siteUrl}${path}`,
		twitterTitle: title,
		twitterDescription: description
	})
	useHead({
		link: [{ rel: 'canonical', href: `${siteUrl}${path}` }],
		script: [{ key: 'page-schema', type: 'application/ld+json', innerHTML: serializeSchema(pageSchema(path, categories)) }]
	})
}
