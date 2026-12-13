import { ref } from 'vue'

/** The id of the page section currently in view, or null near the top of the page. */
export const activeSection = ref<string | null>(null)

/**
 * Tracks which of the given sections crosses the middle of the viewport.
 * Returns a function that stops tracking.
 */
export function observeSections(ids: readonly string[]) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          activeSection.value = entry.target.id
        } else if (activeSection.value === entry.target.id) {
          activeSection.value = null
        }
      }
    },
    // A thin band just above the middle of the viewport: only one section can cross it at a time.
    { rootMargin: '-45% 0px -50% 0px' }
  )

  for (const id of ids) {
    const element = document.getElementById(id)
    if (element) observer.observe(element)
  }

  return () => {
    observer.disconnect()
    activeSection.value = null
  }
}

function scrollBehavior(): ScrollBehavior {
  // Honor the visitor's reduced-motion setting.
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 'auto'
    : 'smooth'
}

/** Scrolls a section into view. */
export function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: scrollBehavior() })
}

/** Scrolls back to the top of the page. */
export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: scrollBehavior() })
}
