<script setup>
const route = useRoute()
const { resolvedAppearance, initializeAppearance } = useSiteAppearance()
let cleanupAppearance

onMounted(() => { cleanupAppearance = initializeAppearance() })
onBeforeUnmount(() => cleanupAppearance?.())

useHead(() => ({
	bodyAttrs: { class: route.name === 'screens' ? 'page-screens' : '' },
	meta: [{ name: 'theme-color', content: resolvedAppearance.value === 'light' ? '#A5A5A5' : '#111111' }]
}))
</script>

<template>
	<NuxtPage />
	<PlusGrid v-if="!['support', 'screens', 'features', 'security'].includes(route.name)" />
</template>
