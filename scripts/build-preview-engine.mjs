import { fileURLToPath } from 'node:url'
import { build } from 'vite'
import vue from '@vitejs/plugin-vue'

// A separate document and bundle keep the temporary tool isolated from Nuxt.
await build({
	configFile: false,
	root: fileURLToPath(new URL('../standalone/preview-engine/', import.meta.url)),
	base: '/preview-engine/',
	plugins: [vue()],
	build: {
		outDir: fileURLToPath(new URL('../public/preview-engine/', import.meta.url)),
		emptyOutDir: true,
	},
})
