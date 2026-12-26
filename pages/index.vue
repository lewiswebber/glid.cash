<script setup>
import { design } from '~/assets/content/home'

usePageSeo('/')

const homepage = ref(null)
const { $initHomeAnimations } = useNuxtApp()
let cleanup

onMounted(() => {
	cleanup = $initHomeAnimations?.(homepage.value)
})

onBeforeUnmount(() => {
	cleanup?.()
})
</script>

<template>
	<div ref="homepage">
		<SiteHeader />
		<main id="top">
			<HomeBanner3D />
			<HomeIntro />
			<SlideshowAuto id="design" :contents="design" />
			<Waitlist :animate="false" />
		</main>
		<SiteFooter />
	</div>
</template>
