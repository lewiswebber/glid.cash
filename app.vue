<script setup>
const route = useRoute()

useHead(() => ({
	bodyAttrs: { class: route.name === 'screens' ? 'page-screens' : '' }
}))
</script>

<template>
	<NuxtPage />
	<PlusGrid v-if="!['faqs', 'screens'].includes(route.name)" />
</template>
