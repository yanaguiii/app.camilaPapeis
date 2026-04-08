import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function useScrollAnimation() {
  const registered = ref(false)

  onMounted(() => {
    if (!registered.value) {
      gsap.registerPlugin(ScrollTrigger)
      registered.value = true
    }
  })

  function fadeUp(el: string | Element, options: Record<string, any> = {}) {
    return gsap.from(el, {
      y: 60,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        once: true,
        ...options.scrollTrigger,
      },
      ...options,
    })
  }

  function fadeIn(el: string | Element, options: Record<string, any> = {}) {
    return gsap.from(el, {
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        once: true,
        ...options.scrollTrigger,
      },
      ...options,
    })
  }

  function staggerUp(el: string | Element, options: Record<string, any> = {}) {
    return gsap.from(el, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        once: true,
        ...options.scrollTrigger,
      },
      ...options,
    })
  }

  function parallax(el: string | Element, speed: number = 50) {
    return gsap.to(el, {
      yPercent: speed,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    })
  }

  return { fadeUp, fadeIn, staggerUp, parallax }
}
