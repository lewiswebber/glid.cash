<template>
	<div class="plus-grid" aria-hidden="true">
		<img src="/img/plus.svg" class="plus-grid__cell plus-grid__cell--left" width="24" height="24" alt="">
		<img src="/img/plus.svg" class="plus-grid__cell plus-grid__cell--right" width="24" height="24" alt="">
	</div>
</template>

<style scoped lang="scss">
@use '~/assets/scss/variables' as *;
// Two fixed marks, vertically centred on the left and right edges.
.plus-grid {
	--mark-size: 1.9vw;
	@media (max-width: $break-s) {
		--mark-size: 3vh;
		display: none;
	}

	position: fixed;
	inset: 0;
	z-index: 100;
	pointer-events: none;
	user-select: none;
	opacity: 0.8;
	mix-blend-mode: difference;

	&__cell {
		// filter: var(--icon-filter);
		display: block;
		width: var(--mark-size);
		height: var(--mark-size);
		position: absolute;
		top: 50%;
		transform: translateY(-50%);

		&--left {
			left: var(--edge);
		}

		&--right {
			right: var(--edge);
		}
	}
}

@media print {
	.plus-grid {
		display: none;
	}
}
</style>
