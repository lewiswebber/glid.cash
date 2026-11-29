<script setup>
const route = useRoute()
</script>

<template>
	<NuxtPage />
	<PlusGrid v-if="route.name !== 'faqs'" />
</template>
