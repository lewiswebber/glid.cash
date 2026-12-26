<script setup>
/*
A slideshow that has to be finished before the page scrolls on, in Slideshow's layout (a text
card beside a media column; on mobile, media above the card). Behaviour: one
screen tall; as it rises it scales up to full size; when its top reaches the top of the screen
the page locks there, and each scroll, swipe or key moves one slide, with a timed wipe, not by
scrolling. On the last slide, scrolling down unlocks the page and carries on; on the first,
scrolling up does. Coming back from below locks onto the last slide; from above, the first.

contents: { subtitle, slides: [{ title, paragraphs, note?, image?, video?, videoWebm?, videoType?, alt, theme, appearance? }] }
With a video, the image is its poster (optional). videoType 'screen' (default) is a screen
recording in the phone frame; 'fill' is the media column's full height, centred, with its width
from its own proportions, for a transparent video over the gradient. A transparent video needs
two files: video is HEVC with alpha (WebKit), videoWebm is VP9 with alpha (Chrome, Firefox).
The same files serve every screen size.
*/
const props = defineProps({
	contents: {
		type: Object,
		required: true
	},
	id: {
		type: String,
		required: true
	}
})

// Tweakable settings.
const settings = {
	// Time (s) a slide change takes; input is ignored meanwhile, so one scroll is one slide.
	duration: 0.8,
	// Phone screen position and size, as % of the media area's height.
	screenTop: 11,
	screenHeight: 97,
	// Entrance (desktop): scales up from this as the section rises, reaching full size as its top reaches the top.
	enterScale: 0.9,
	// Seconds to ease onto the section when a scroll would carry past it.
	arriveDuration: 0.6,
	// Exit (desktop): after the last slide it scales back down to this and fades out as it leaves.
	leaveScale: 0.9
}

const root = ref(null)
const videos = ref([])
const index = ref(0)
const count = computed(() => props.contents.slides.length)
const last = computed(() => count.value - 1)

const style = computed(() => ({
	'--duration': `${settings.duration}s`,
	'--screen-top': settings.screenTop,
	'--screen-height': settings.screenHeight,
	'--enter-scale': settings.enterScale,
	'--leave-scale': settings.leaveScale,
	'--progress': last.value ? index.value / last.value : 1
}))

const pad = number => String(number).padStart(2, '0')
const reduceMotion = import.meta.client && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/*
Slides. Changing slide is time-based, like any slideshow: the incoming slide wipes up over the
current one (or the current one wipes down to reveal the previous), and nothing else moves.
*/
let previous = 0
let moving = false
let movingTimer = 0

function show(next) {
	if (next === index.value) return
	previous = index.value
	index.value = next
	moving = true
	clearTimeout(movingTimer)
	movingTimer = setTimeout(() => {
		moving = false
		syncVideos()
	}, reduceMotion ? 300 : settings.duration * 1000)
	syncVideos()
}

/*
Video playback. A slide's video starts as soon as its slide becomes the current one, always
from the beginning, and the one it's replacing keeps playing until the change has finished
(it's still visible until then), then rewinds.
Everything pauses off screen. Chrome etc. load the current and neighbouring videos once the
section is near, hold each on its first frame and restart it from 0:00 when its slide comes up.
WebKit autoplays every video at mount (much faster to start there), pauses it unless current,
and then only plays and pauses it (see "Screen recordings" in Slideshow.vue).
Reduced motion: no playback; posters only.
*/
// Seeking exactly to 0 can be skipped as a no-op while the poster is up.
const FIRST_FRAME = 0.001
const playing = new Set()
let controlled = false
let webkit = false
let onScreen = false
let near = false

function isWebKit() {
	const ua = navigator.userAgent
	// iPadOS reports itself as a Mac; touch support gives it away.
	const iOS = /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
	const safari = /Safari\//.test(ua) && !/Chrome|Chromium|CriOS|FxiOS|EdgiOS|Edg\/|OPR|Android/.test(ua)
	return iOS || safari
}

function syncVideos() {
	if (!controlled) return
	for (const video of videos.value) {
		const i = Number(video.dataset.index)
		if (!webkit && near && Math.abs(i - index.value) <= 1 && video.preload === 'none') {
			video.preload = 'auto'
			video.load()
			// Loading resets the element, so a video already told to play has to be told again.
			if (playing.has(video)) video.play().catch(() => {})
		}
		const current = onScreen && i === index.value
		const leaving = onScreen && moving && i === previous
		if (current && !playing.has(video)) {
			playing.add(video)
			if (!webkit) video.currentTime = 0
			video.play().catch(() => {})
		} else if (!current && !leaving && playing.has(video)) {
			playing.delete(video)
			video.pause()
			// Hidden now: rewind, so it starts from the beginning next time its slide comes up
			// (here rather than just before playing, which makes Safari slow to start).
			video.currentTime = 0
		}
	}
}

// Chrome etc.: once loaded, hold a video on its first frame (unless it's already playing).
const showFirstFrame = event => {
	const video = event.target
	if (!playing.has(video)) video.currentTime = FIRST_FRAME
}

// WebKit: the first time an autoplaying video starts, pause it unless its slide is current.
const holdOpeningFrame = event => {
	const video = event.target
	if (!playing.has(video)) video.pause()
}

function setUpVideos() {
	if (!videos.value.length) return
	webkit = isWebKit()
	// Only WebKit shows HEVC alpha, and only it lacks VP9 alpha, so choose by engine, not <source>
	// order (Chrome on a Mac can play HEVC, but drops the transparency).
	if (!webkit) videos.value.forEach(video => {
		if (video.dataset.webm) video.src = video.dataset.webm
	})
	if (reduceMotion) return
	controlled = true
	videos.value.forEach(video => {
		if (!webkit) {
			video.addEventListener('loadeddata', showFirstFrame)
			return
		}
		video.addEventListener('playing', holdOpeningFrame, { once: true })
		video.preload = 'auto'
		video.autoplay = true
		video.load()
	})
}

/*
Locking. When the section's top reaches the top of the screen with slides still to see in that
direction, the page stops there (Lenis stopped: its stylesheet clips the page's overflow, which
also halts touch momentum, the keyboard and the scrollbar) and scroll input changes slides
instead. Scrolling down from the last slide or up from the first starts the page again.

Wheel input arrives through Lenis's virtualScroll hook, which sees every wheel and touch event
before Lenis does, stopped or not. Approaching with the wheel, the page eases to the section's
top rather than overshooting it.

Touch: iOS only lets a page stop a touch from scrolling before it starts (once the page moves,
touchmove is no longer cancelable), and ignores scrollTo while it glides. So on this page Lenis
drives touch scrolling (syncTouch: finger and momentum), and a touch that would carry past the
section's top is stopped at it: a drag there and then, a flick by easing to it, like the wheel.

A trackpad (or Magic Mouse) swipe keeps sending wheel events for a second or more after the
finger lifts. That momentum must not change more slides, or carry on out of the section. So
after a change, or arriving, wheel input is ignored until the user scrolls afresh: after a
pause in the events (timed by their own timestamps), or when they clearly rise again (momentum
only ever fades; a new swipe ramps up).
*/
const input = {
	// A gap in wheel events this long (ms) means the next one is a fresh scroll if it's slow;
	// this long, whatever follows.
	quiet: 150,
	pause: 400,
	// Finger travel (px) that changes slide while dragging, or on release for a short flick.
	touchDrag: 24,
	touchFlick: 16
}
let lenis = null
let previousVirtualScroll
let locked = false
let arriving = false
// While held, the frame is forced to full size (scroll timelines differ slightly by browser).
const held = ref(false)
let lastScrollY = 0
// Recent wheel speeds (px per 16ms), and whether leftover momentum is still being ignored.
let wheel = []
let lastWheel = 0
let wheelDirection = 0
let stale = false
let touch = { total: 0, done: false }
let previousSyncTouch = false

const average = values => values.reduce((sum, value) => sum + value, 0) / Math.max(1, values.length)

// Record a wheel event, and clear `stale` if it's the start of a fresh scroll.
function trackWheel(delta, now) {
	const size = Math.abs(delta)
	const gap = now - lastWheel
	const reversed = Math.sign(delta) !== wheelDirection
	lastWheel = now
	wheelDirection = Math.sign(delta)
	// A short gap is a pause only if what follows is slow: a busy page (a slide change starting a
	// video) can hold events back, then deliver them merged into one, the same scroll still moving.
	// A long gap, or a change of direction, is always a new scroll.
	const pause = reversed || gap > input.pause
		|| (gap > input.quiet && (!wheel.length || size * 16 / gap < wheel[wheel.length - 1] * 0.5))
	if (pause) wheel = []
	// Speed, not size, for the same reason: merged events are bigger, not faster.
	wheel.push(size * 16 / Math.max(8, pause ? 16 : gap))
	if (wheel.length > 40) wheel.shift()
	// Nothing during a slide change (or easing onto the section) counts as a new scroll: as the
	// finger lifts, the swipe can briefly speed up as momentum takes over.
	if (moving || arriving) {
		stale = true
		return
	}
	if (!stale) return
	if (pause) {
		stale = false
		return
	}
	// Momentum only ever fades, so a clear rise over the last few events is a new swipe, even
	// while the old one is still fading. Averaged, so one uneven event doesn't count; the floor
	// ignores jitter at the very end.
	const recent = average(wheel.slice(-5))
	if (wheel.length >= 15 && recent > 8 && recent > average(wheel.slice(-15, -5)) * 1.8) stale = false
}

// Where the page holds: the section's top at the top of the screen.
const holdTop = () => root.value.getBoundingClientRect().top + window.scrollY

// Whether moving the page to `target` would cross the section's top, going that way.
function crosses(target, direction) {
	const top = holdTop()
	return direction > 0 ? window.scrollY < top - 1 && target >= top : window.scrollY > top + 1 && target <= top
}

function lock(changeSlide = false) {
	if (locked) return
	locked = true
	held.value = true
	arriving = false
	// The touch that arrived doesn't also change slide (unless it's back on the section already).
	if (!changeSlide) touch.done = true
	lastScrollY = holdTop()
	lenis.scrollTo(lastScrollY, { immediate: true, force: true })
	lenis.stop()
}

function unlock() {
	if (!locked) return
	locked = false
	held.value = false
	lenis.start()
}

// Ease to the section's top, then lock.
function arrive() {
	arriving = true
	stale = true
	lenis.scrollTo(holdTop(), {
		immediate: reduceMotion,
		// A set time, ending crisply: Lenis's default lerp crawls the last few pixels, and input is
		// ignored until it locks.
		duration: settings.arriveDuration,
		easing: t => 1 - (1 - t) ** 3,
		onComplete: () => {
			if (arriving) lock()
		}
	})
}

// Whether there are slides left to see in a direction.
const slidesLeft = direction => direction > 0 ? index.value < last.value : index.value > 0

// A scroll in a direction while locked: change slide, or unlock past either end (false: let it scroll).
function advance(direction) {
	if (moving) return true
	if (!slidesLeft(direction)) {
		unlock()
		return false
	}
	show(index.value + direction)
	return true
}

function onVirtualScroll(data) {
	if (previousVirtualScroll?.(data) === false) return false
	const { event, deltaY } = data
	const type = event.type
	if (!root.value) return true
	const isWheel = type === 'wheel'
	// The event's own time, not now: if the page is briefly busy (a slide change starting a video),
	// momentum events queue up and arrive together, which would otherwise look like a pause.
	if (isWheel) trackWheel(deltaY, event.timeStamp)
	const swallow = () => {
		if (event.cancelable) event.preventDefault()
		return false
	}

	if (type === 'touchstart') {
		touch = { total: 0, done: arriving }
		// A tap would stop Lenis's easing to the top before it locks; let it finish.
		return !arriving
	}

	const direction = Math.sign(deltaY)
	// Still on the section after leaving it at either end, and scrolling back into the slides: hold again.
	if (!locked && !arriving && direction && slidesLeft(direction) && Math.abs(window.scrollY - holdTop()) <= 1) lock(true)
	if (isWheel) {
		if (arriving) return swallow()
		if (locked) {
			if (!direction || stale || moving) return swallow()
			if (advance(direction)) {
				// Ignore the rest of this swipe.
				stale = true
				return swallow()
			}
			// Unlocked: this scroll carries on out of the section.
			return true
		}
		// Approaching: if this scroll would carry past the section's top, ease to it instead.
		if (crosses(lenis.targetScroll + deltaY, direction) && slidesLeft(direction)) {
			arrive()
			return swallow()
		}
		return true
	}

	// Touch, approaching: stop a drag at the top, or ease a flick to it.
	if (!locked) {
		if (arriving || touch.done) return swallow()
		if (!direction) return true
		// On release Lenis turns the swipe's speed into momentum, this far.
		const delta = type === 'touchend'
			? direction * Math.abs(lenis.velocity) ** lenis.options.touchInertiaExponent
			: deltaY
		if (!crosses(lenis.targetScroll + delta, direction) || !slidesLeft(direction)) return true
		touch.done = true
		if (type === 'touchend') arrive()
		else lock()
		return swallow()
	}

	// Touch, while locked: one change per touch, once the finger has travelled far enough (or flicked on release).
	if (touch.done) return swallow()
	if (type === 'touchmove') touch.total += deltaY
	const pull = Math.sign(touch.total)
	const travelled = Math.abs(touch.total)
	if (!pull || moving) return swallow()
	if (travelled >= input.touchDrag || (type === 'touchend' && travelled >= input.touchFlick)) {
		// Past either end, unlock, and this touch carries on scrolling the page.
		if (!advance(pull)) return true
		touch.done = true
	}
	return swallow()
}

const STEP_KEYS = { ArrowDown: 1, PageDown: 1, ' ': 1, ArrowUp: -1, PageUp: -1 }
function onKeydown(event) {
	if (!locked) return
	let direction = STEP_KEYS[event.key]
	if (!direction || event.altKey || event.ctrlKey || event.metaKey) return
	if (event.target.closest?.('input, textarea, select, [contenteditable]')) return
	// Space on a focused link or button presses it.
	if (event.key === ' ' && event.target.closest?.('a, button')) return
	if (event.key === ' ' && event.shiftKey) direction = -1
	// Past either end, unlock and let the key scroll the page as usual.
	if (advance(direction)) event.preventDefault()
}

/*
On scroll (touch momentum, the keyboard, the scrollbar, or the wheel): lock when the section's top
passes the top of the screen with slides left in that direction. A jump (a link, a dragged
scrollbar) doesn't lock. Once the section is entirely out of view, reset it for the way back in:
the first slide from above, the last from below.
*/
function onScroll() {
	if (!root.value) return
	if (locked) return
	const y = window.scrollY
	const top = holdTop()
	const jump = Math.abs(y - lastScrollY) > window.innerHeight / 2
	if (!arriving && !jump) {
		if (lastScrollY < top - 1 && y >= top - 1 && slidesLeft(1)) lock()
		else if (lastScrollY > top + 1 && y <= top + 1 && slidesLeft(-1)) lock()
	}
	lastScrollY = y
	if (locked) return
	const rect = root.value.getBoundingClientRect()
	if (rect.top >= window.innerHeight && index.value !== 0) show(0)
	else if (rect.bottom <= 0 && index.value !== last.value) show(last.value)
}

// Keep the page on the section if the window resizes while locked.
function onResize() {
	if (locked) lenis.scrollTo(holdTop(), { immediate: true, force: true })
}

let observer
let nearObserver

onMounted(() => {
	setUpVideos()
	observer = new IntersectionObserver(([entry]) => {
		onScreen = entry.isIntersecting
		syncVideos()
	})
	observer.observe(root.value)
	// Within a screen of the viewport: early enough to load the first videos.
	nearObserver = new IntersectionObserver(([entry]) => {
		near = entry.isIntersecting
		syncVideos()
	}, { rootMargin: '100% 0px' })
	nearObserver.observe(root.value)

	lenis = useNuxtApp().$lenis
	if (!lenis) return
	previousVirtualScroll = lenis.options.virtualScroll
	previousSyncTouch = lenis.options.syncTouch
	lenis.options.syncTouch = true
	lenis.options.virtualScroll = onVirtualScroll
	lastScrollY = window.scrollY
	lenis.on('scroll', onScroll)
	window.addEventListener('keydown', onKeydown)
	window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
	observer?.disconnect()
	nearObserver?.disconnect()
	clearTimeout(movingTimer)
	videos.value.forEach(video => {
		video.removeEventListener('loadeddata', showFirstFrame)
		video.removeEventListener('playing', holdOpeningFrame)
	})
	if (!lenis) return
	unlock()
	lenis.options.virtualScroll = previousVirtualScroll
	lenis.options.syncTouch = previousSyncTouch
	lenis.off('scroll', onScroll)
	window.removeEventListener('keydown', onKeydown)
	window.removeEventListener('resize', onResize)
})
</script>

<template>
	<section :id="id" ref="root" class="slideshow-auto" :class="{ 'slideshow-auto--held': held }" :aria-labelledby="`${id}-title`" :style="style">
		<div class="slideshow-auto__frame">
			<div class="slideshow-auto__media">
				<div
					v-for="(slide, i) in contents.slides"
					:key="slide.title"
					class="slideshow-auto__slide"
					:class="{ 'slideshow-auto__slide--below': i > index }"
					:aria-hidden="i !== index"
				>
					<div class="slideshow-auto__layer" :class="[`gradient__${slide.theme}`, { 'gradient--light': slide.appearance === 'light' }]">
						<video
							v-if="slide.video"
							ref="videos"
							:class="slide.videoType === 'fill' ? 'slideshow-auto__fill' : 'slideshow-auto__phone'"
							:width="slide.videoType === 'fill' ? undefined : 1260"
							:height="slide.videoType === 'fill' ? undefined : 2736"
							:src="slide.video"
							:poster="slide.image"
							:data-webm="slide.videoWebm"
							:data-index="i"
							:aria-label="slide.alt"
							muted
							loop
							playsinline
							preload="none"
						/>
						<div v-else class="slideshow-auto__phone">
							<img :src="slide.image" width="630" height="1368" :alt="slide.alt" fetchpriority="low" decoding="async">
						</div>
					</div>
				</div>
			</div>
			<div class="slideshow-auto__card">
				<h2 :id="`${id}-title`" class="slideshow-auto__label monospace opacity__50" data-splitting effect__titleRandom>{{ contents.subtitle }}</h2>
				<div class="slideshow-auto__texts">
					<article
						v-for="(slide, i) in contents.slides"
						:key="slide.title"
						class="slideshow-auto__text"
						:class="{ 'slideshow-auto__text--current': i === index, 'slideshow-auto__text--below': i > index }"
						:aria-hidden="i !== index"
					>
						<h3 class="text-lead">{{ slide.title }}</h3>
						<div class="slideshow-auto__description monospace opacity__50">
							<p v-for="paragraph in slide.paragraphs" :key="paragraph">{{ paragraph }}</p>
							<small v-if="slide.note" class="slideshow-auto__note">{{ slide.note }}</small>
						</div>
					</article>
				</div>
				<div v-if="count > 1" class="slideshow-auto__progress monospace" aria-hidden="true">
					<span class="opacity__50">{{ pad(index + 1) }}</span>
					<span class="slideshow-auto__bar">
						<span class="slideshow-auto__bar-fill" />
					</span>
					<span class="opacity__50">{{ pad(count) }}</span>
				</div>
			</div>
		</div>
	</section>
</template>

<style scoped lang="scss">
@use '~/assets/scss/variables' as *;

/*
Desktop sizes from the Figma 1665 frame, in vw; the layout is Slideshow's.
The section is the large viewport's height, so it covers the screen however iOS's toolbar sits;
the frame keeps to the small viewport (--toolbar is the difference), clear of the toolbar.
*/
.slideshow-auto {
	--gap: 1.2vw;
	--toolbar: calc(100lvh - 100svh);
	--ease: cubic-bezier(.65, 0, .35, 1);
	position: relative;
	height: 100lvh;
	background: var(--bgcolor);

	&__frame {
		position: absolute;
		inset: 0 0 var(--toolbar);
		display: grid;
		grid-template-columns: 513fr 1097fr;
		gap: var(--gap);
		padding: var(--gap);
	}

	&__media,
	&__card {
		--primarycolor: rgb(var(--slideshow-text));
		--grey: #bababa;
		color: rgb(var(--slideshow-text));
		border-radius: var(--radius-l);
	}

	&__media {
		position: relative;
		grid-column: 2;
		grid-row: 1;
		overflow: hidden;
		// Keeps the rounded clip on transformed children in Safari.
		isolation: isolate;
		container-type: size;
		background: #000;
	}

	/*
	A wipe: each slide below the current one waits below the column; the incoming one rises over
	the current one while its content is held still by an equal and opposite offset, so the next
	gradient is revealed in place. Going back, the current one drops away the same way.
	*/
	&__slide {
		position: absolute;
		inset: 0;
		overflow: hidden;
		transition: transform var(--duration) var(--ease);

		&--below {
			transform: translate3d(0, 100%, 0);
		}
	}

	&__layer {
		position: absolute;
		inset: 0;
		transition: transform var(--duration) var(--ease);
	}

	&__slide--below &__layer {
		transform: translate3d(0, -100%, 0);
	}

	// Figma: 402 × 874 phone, 60px corners.
	&__phone {
		position: absolute;
		top: calc(var(--screen-top) * 1cqh);
		right: 0;
		left: 0;
		width: calc(var(--screen-height) * 1cqh * 402 / 874);
		height: calc(var(--screen-height) * 1cqh);
		margin: 0 auto;
		overflow: hidden;
		border-radius: calc(var(--screen-height) * 1cqh * 60 / 874);

		// Squircle corners need a larger radius to match the rounded fallback visually.
		@supports (corner-shape: squircle) {
			corner-shape: squircle;
			border-radius: calc(var(--screen-height) * 1cqh * 60 / 500);
		}

		// A video is the frame itself; an image fills its frame.
		&:is(video) {
			display: block;
			object-fit: cover;
			filter: brightness(1.2) saturate(1.1);
		}

		img {
			display: block;
			width: 100%;
			height: 100%;
			object-fit: cover;
			filter: saturate(1.1);
		}
	}

	// A transparent video at full height, centred; auto margins centre it even when it's wider than the space.
	&__fill {
		position: absolute;
		inset: 0;
		display: block;
		width: auto;
		height: 100%;
		margin: 0 auto;
	}

	/* Text column; extra room at the top for the fixed header. */
	&__card {
		display: flex;
		flex-direction: column;
		grid-column: 1;
		grid-row: 1;
		min-height: 0;
		padding: calc(var(--edge) + var(--nav-height) + 1.2vw) 4.4vw 3.1vw;
		background: var(--slideshow-card);
	}

	&__label {
		margin-bottom: 1.2vw;
	}

	// Slides share one cell, so the column fits the tallest.
	&__texts {
		display: grid;
		flex: 1;
	}

	// Cross-fade: the outgoing text fades and drifts up (down when going back) as the incoming one follows a beat later.
	&__text {
		display: flex;
		flex-direction: column;
		grid-area: 1 / 1;
		opacity: 0;
		transform: translate3d(0, -2svh, 0);
		transition:
			opacity calc(var(--duration) * .4) ease,
			transform var(--duration) var(--ease);

		&--below {
			transform: translate3d(0, 2svh, 0);
		}

		&--current {
			opacity: 1;
			transform: none;
			transition-delay: calc(var(--duration) * .35), 0s;
			transition-duration: calc(var(--duration) * .5), var(--duration);
		}
	}

	&__description {
		width: 17.6vw;
		margin-top: auto;

		p + p {
			margin-top: 1.2em;
		}
	}

	// Short aside under a slide's copy; a <small>, so the mobile p + p rule leaves it showing.
	&__note {
		display: block;
		margin-top: 1.2em;
		font-size: inherit;
	}

	// "01 —— 05" along the card bottom; a 30% track and a solid fill, in the text colour.
	&__progress {
		display: flex;
		align-items: center;
		gap: 1em;
		margin-top: 8.2vw;
	}

	&__bar {
		position: relative;
		flex: 1;
		height: 1px;
		overflow: hidden;
		background: rgb(var(--slideshow-text) / 30%);
	}

	&__bar-fill {
		position: absolute;
		inset: 0;
		background: rgb(var(--slideshow-text));
		transform: scaleX(var(--progress));
		transform-origin: left;
		transition: transform var(--duration) var(--ease);
	}

	// Reduced motion: slides and text simply cross-fade in place.
	@media (prefers-reduced-motion: reduce) {
		--duration: .3s;

		&__slide {
			transition: opacity var(--duration) ease;

			&--below {
				opacity: 0;
			}
		}

		&__slide--below,
		&__slide--below &__layer,
		&__text {
			transform: none;
		}
	}

	/*
	Desktop entrance and exit, on a view timeline of the section: from its top at the bottom of
	the viewport to its top at the top (where the page locks), the frame scales up to full size,
	fading in over the first half. Leaving, the reverse. Keep these as entry / exit ranges:
	Chrome mis-times mixed ones such as "entry 0% exit-crossing 0%".
	*/
	@supports (animation-timeline: view()) {
		@media (min-width: ($break-s + 1px)) and (prefers-reduced-motion: no-preference) {
			view-timeline: --slideshow-auto block;

			&__frame {
				will-change: transform;
				animation:
					slideshow-auto-enter linear both,
					slideshow-auto-leave linear forwards;
				animation-timeline: --slideshow-auto, --slideshow-auto;
				animation-range:
					entry 0% entry 100%,
					exit 0% exit 100%;
			}
		}
	}

	// Held on the section: exactly full size (the timeline can end a few px short).
	&--held &__frame {
		animation: none;
		opacity: 1;
		transform: none;
	}

	/* Mobile: below the top navigation, with media above text. */
	@media (max-width: $break-s) {
		--gap: 10px;

		&__frame {
			grid-template-columns: 1fr;
			grid-template-rows: minmax(0, 1fr) auto;
			padding-top: calc(var(--edge) + var(--nav-height) + env(safe-area-inset-top) + var(--gap));
			padding-bottom: calc(var(--gap) + env(safe-area-inset-bottom));
		}

		&__media {
			grid-column: 1;
			grid-row: 1;
		}

		&__card {
			grid-row: 2;
			padding: 20px;
		}

		&__label {
			margin-bottom: 20px;
		}

		&__texts {
			flex: none;
		}

		&__description {
			width: 100%;
			margin-top: 20px;

			// First paragraph only, so the card fits smaller phones.
			p + p {
				display: none;
			}
		}

		&__progress {
			margin-top: 20px;
		}
	}
}

@keyframes slideshow-auto-enter {
	0% {
		opacity: 0;
		transform: scale(var(--enter-scale));
		transform-origin: 50% 0;
	}

	50% {
		opacity: 1;
	}

	100% {
		transform: none;
		transform-origin: 50% 0;
	}
}

@keyframes slideshow-auto-leave {
	0% {
		transform: none;
		transform-origin: 50% 100%;
	}

	50% {
		opacity: 1;
	}

	100% {
		opacity: 0;
		transform: scale(var(--leave-scale));
		transform-origin: 50% 100%;
	}
}
</style>
