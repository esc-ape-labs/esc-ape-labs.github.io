import { onBeforeUnmount, onMounted, type Ref } from 'vue'

// On the home page, the first downward scroll from the first screen carries the visitor to the
// next section and lines its top up under the header. After that, scrolling is ordinary: below
// the section nothing is touched, and scrolling back up is never taken over.
//
// Visitors who ask their system for reduced motion keep ordinary scrolling everywhere.

const DURATION = 600 // ms the scroll takes
const QUIET = 180 // ms without wheel events before the wheel is handed back

export function useHeroSnap(section: Ref<HTMLElement | null>) {
  let animating = false
  let frame = 0
  let holdingWheel = false
  let quietTimer = 0
  let touchStartY: number | null = null
  let holdingTouch = false

  /** Where the page must be scrolled for the section to sit right under the header. */
  function sectionTop(): number | null {
    const element = section.value
    if (!element) return null

    const header = document.querySelector('header')
    const headerHeight = header ? header.getBoundingClientRect().height : 0
    const top = element.getBoundingClientRect().top + window.scrollY - headerHeight
    const lowest = document.documentElement.scrollHeight - window.innerHeight

    return Math.max(0, Math.min(Math.round(top), lowest))
  }

  /** Returns where to scroll to, or null when this scroll should be left alone. */
  function snapTarget(): number | null {
    if (animating) return null
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null
    // Zoomed in with a pinch: the visitor is panning around, not paging.
    if ((window.visualViewport?.scale ?? 1) > 1.01) return null
    // The phone menu is open over the page.
    if (document.querySelector('header [aria-expanded="true"]')) return null

    const top = sectionTop()
    if (top === null || window.scrollY >= top - 2) return null

    return top
  }

  function scrollToTarget(top: number) {
    const from = window.scrollY
    const start = performance.now()
    animating = true

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / DURATION)
      const eased = progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2

      // 'instant' so the page's own smooth scrolling does not smooth each frame again.
      window.scrollTo({ top: from + (top - from) * eased, behavior: 'instant' })

      if (progress < 1) {
        frame = requestAnimationFrame(step)
      } else {
        animating = false
      }
    }

    frame = requestAnimationFrame(step)
  }

  // A trackpad keeps sending wheel events for a second or so after the fingers lift. They are
  // held back until they stop, so they do not push the page on past the section.
  function holdWheel() {
    holdingWheel = true
    window.clearTimeout(quietTimer)
    quietTimer = window.setTimeout(() => {
      holdingWheel = false
    }, QUIET)
  }

  function onWheel(event: WheelEvent) {
    // Ctrl + wheel zooms; a mostly sideways wheel is not a scroll down the page.
    if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return

    if (animating || (holdingWheel && event.deltaY > 0)) {
      event.preventDefault()
      holdWheel()
      return
    }

    if (event.deltaY <= 0) return

    const top = snapTarget()
    if (top === null) return

    event.preventDefault()
    holdWheel()
    scrollToTarget(top)
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return

    const scrollsDown =
      event.key === 'ArrowDown' || event.key === 'PageDown' || (event.key === ' ' && !event.shiftKey)
    if (!scrollsDown) return

    // Leave keys alone where they mean something else: typing, or Space pressing a button.
    const target = event.target
    if (target instanceof HTMLElement) {
      if (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return
      if (event.key === ' ' && target.tagName === 'BUTTON') return
    }

    if (animating) {
      event.preventDefault()
      return
    }

    const top = snapTarget()
    if (top === null) return

    event.preventDefault()
    scrollToTarget(top)
  }

  function onTouchStart(event: TouchEvent) {
    holdingTouch = false
    // A touch that starts on a link or button stays an ordinary tap, however the finger wobbles.
    const onControl = event.target instanceof Element && event.target.closest('a, button')
    touchStartY = event.touches.length === 1 && !onControl ? event.touches[0].clientY : null
  }

  function onTouchMove(event: TouchEvent) {
    if (animating || holdingTouch) {
      if (event.cancelable) event.preventDefault()
      return
    }

    if (touchStartY === null || event.touches.length !== 1) return

    const moved = event.touches[0].clientY - touchStartY
    if (moved === 0) return

    // The direction is decided once per touch. A browser only lets the first move be cancelled,
    // so it cannot wait for a longer drag.
    touchStartY = null
    if (moved > 0 || !event.cancelable) return

    const top = snapTarget()
    if (top === null) return

    event.preventDefault()
    holdingTouch = true
    scrollToTarget(top)
  }

  function onTouchEnd() {
    touchStartY = null
    holdingTouch = false
  }

  onMounted(() => {
    // Not passive: these handlers have to be able to cancel the browser's own scroll.
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    window.addEventListener('touchcancel', onTouchEnd, { passive: true })
    window.addEventListener('keydown', onKeydown)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('wheel', onWheel)
    window.removeEventListener('touchmove', onTouchMove)
    window.removeEventListener('touchstart', onTouchStart)
    window.removeEventListener('touchend', onTouchEnd)
    window.removeEventListener('touchcancel', onTouchEnd)
    window.removeEventListener('keydown', onKeydown)
    cancelAnimationFrame(frame)
    window.clearTimeout(quietTimer)
  })
}
