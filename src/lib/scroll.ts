import type { SectionId } from '../types'

export function scrollToSection(sectionId: SectionId) {
  const element = document.getElementById(sectionId)
  if (!element) return

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  element.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' })
  window.history.replaceState(null, '', sectionId === 'home' ? window.location.pathname : `#${sectionId}`)
}

export function scrollToTop() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  window.history.replaceState(null, '', window.location.pathname)
}
