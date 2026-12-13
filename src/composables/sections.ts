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
