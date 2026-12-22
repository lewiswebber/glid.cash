import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import Splitting from 'splitting'
import { TextAnimator } from '~/assets/js/textanimator'

// Homepage scroll and hover effects, bound to attributes (see CLAUDE.md).
export default defineNuxtPlugin(() => {
	gsap.registerPlugin(ScrollTrigger)
	const cssScrollTimeline = CSS.supports('animation-timeline: scroll()')
	ScrollTrigger.config({
		ignoreMobileResize: true
	})
	return {
		provide: {
			initHomeAnimations(root) {
				const originals = [...root.querySelectorAll('[data-splitting]')].map(el => [el, el.innerHTML])
				Splitting({
					target: originals.map(([el]) => el),
					by: 'words'
				})
				const media = gsap.matchMedia()
				media.add({
					mobile: '(max-width: 600px)',
					desktop: '(min-width: 601px)',
					reduce: '(prefers-reduced-motion: reduce)'
				}, context => {
					if (context.conditions.reduce) return
					const mobile = context.conditions.mobile
					const scrub = mobile ? 0.5 : true
					root.querySelectorAll('[effect__textFade]').forEach(el => {
						// Words and [effect__fadeItem] blocks (fields, links) fade in document order.
						gsap.fromTo(el.querySelectorAll('.word, [effect__fadeItem]'), {
							opacity: 0
						}, {
							ease: 'none',
							opacity: 1,
							stagger: 0.05,
							scrollTrigger: {
								trigger: el,
								start: mobile ? 'top 80%' : 'top 70%',
								end: 'bottom 80%',
								scrub
							}
						})
					})
					root.querySelectorAll('[effect__titleRandom]').forEach(el => {
						gsap.set(el, {
							perspective: 1000
						})
						gsap.fromTo(el.querySelectorAll('.word'), {
							transformOrigin: '50% 100%',
							opacity: 0,
							z: -100
						}, {
							ease: 'power4',
							opacity: 1,
							rotationX: 0,
							z: 0,
							stagger: {
								each: 0.03,
								from: 'random'
							},
							scrollTrigger: {
								trigger: el,
								start: 'top 90%',
								end: 'top 50%',
								scrub
							}
						})
					})
					// Tagline fades run as CSS scroll-driven animations where supported (effects.scss).
					if (!cssScrollTimeline) root.querySelectorAll('[effect__fadeOut]').forEach(el => {
						gsap.fromTo(el, {
							opacity: 1,
							yPercent: 0
						}, {
							ease: 'none',
							opacity: 0,
							yPercent: mobile ? 0 : 50,
							// Measure the non-animated banner, not the browser's changing viewport height.
							scrollTrigger: {
								trigger: el.parentElement,
								start: 'top -200',
								end: 'bottom 200',
								scrub
							}
						})
					})

					if (!cssScrollTimeline) root.querySelectorAll('[effect__fadeOut2]').forEach(el => {
						gsap.fromTo(el, {
							opacity: 1,
							yPercent: 0
						}, {
							ease: 'none',
							opacity: 0,
							yPercent: 100,
							// Measure the non-animated banner, not the browser's changing viewport height.
							scrollTrigger: {
								trigger: el.parentElement,
								start: 'top top',
								end: 'top -100',
								scrub
							}
						})
					})
					const hoverCleanup = []
					if (!mobile) root.querySelectorAll('.hover_effect').forEach(el => {
						// Components with their own animation lifecycle must not be initialized by a parent too.
						const owner = el.closest('[data-animation-scope]')
						if (owner && owner !== root) return
						const animator = new TextAnimator(el)
						const enter = () => animator.animate()
						const leave = () => animator.reset()
						el.addEventListener('mouseenter', enter)
						el.addEventListener('mouseleave', leave)
						el.addEventListener('focus', enter)
						el.addEventListener('blur', leave)
						hoverCleanup.push(() => {
							animator.destroy()
							el.removeEventListener('mouseenter', enter)
							el.removeEventListener('mouseleave', leave)
							el.removeEventListener('focus', enter)
							el.removeEventListener('blur', leave)
						})
					})
					return () => {
						hoverCleanup.forEach(cleanup => cleanup())
					}
				}, root)
				const refresh = () => ScrollTrigger.refresh()
				document.fonts.ready.then(() => {
					if (root.isConnected) refresh()
				})
				window.addEventListener('load', refresh, {
					once: true
				})
				return () => {
					window.removeEventListener('load', refresh)
					media.revert()
					originals.forEach(([el, html]) => {
						el.innerHTML = html
						el.classList.remove('splitting', 'words')
					})
				}
			}
		}
	}
})
