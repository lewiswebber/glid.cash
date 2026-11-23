// Adds an email to the Notion waitlist: an Email-type "Email" property, plus a guessed name in
// the "Name" title column. The Notion key stays on the server; the site itself is prerendered,
// and this route runs as a serverless function.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const NOTION_VERSION = '2022-06-28'

// A readable name from the address, e.g. jane_doe99+news@… → "Jane Doe". Falls back to the
// raw local part when nothing word-like is left.
function nameFromEmail(email: string) {
	const local = email.split('@')[0].split('+')[0]
	const words = local.split(/[._-]+/).map(word => word.replace(/\d+/g, '')).filter(Boolean)
	return words.map(word => word[0].toUpperCase() + word.slice(1)).join(' ') || local
}

export default defineEventHandler(async event => {
	const { notionToken, notionDatabaseId } = useRuntimeConfig(event)
	if (!notionToken || !notionDatabaseId) {
		throw createError({ statusCode: 503, statusMessage: 'Sign-ups are not set up yet.' })
	}

	const body = await readBody(event).catch(() => null)
	// Hidden field that only bots fill in: pretend it worked.
	if (body?.website) return { ok: true }

	const email = String(body?.email ?? '').trim().toLowerCase()
	if (email.length > 254 || !EMAIL.test(email)) {
		throw createError({ statusCode: 400, statusMessage: 'Please enter a valid email address.' })
	}

	const notion = (path: string, payload: object) => $fetch<{ results?: unknown[] }>(`https://api.notion.com/v1/${path}`, {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${notionToken}`,
			'Notion-Version': NOTION_VERSION
		},
		body: payload
	})

	try {
		// Signing up twice is fine; it just doesn't add a second row.
		const existing = await notion(`databases/${notionDatabaseId}/query`, {
			filter: { property: 'Email', email: { equals: email } },
			page_size: 1
		})
		if (!existing.results?.length) {
			await notion('pages', {
				parent: { database_id: notionDatabaseId },
				properties: {
					Name: { title: [{ text: { content: nameFromEmail(email) } }] },
					Email: { email }
				}
			})
		}
	} catch (error: any) {
		console.error('Notion sign-up failed:', error?.data?.message || error?.message)
		throw createError({ statusCode: 502, statusMessage: 'Something went wrong. Please try again later.' })
	}

	return { ok: true }
})
