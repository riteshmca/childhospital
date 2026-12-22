import { ArrowUp } from 'lucide-react'
import { useScrollPosition } from '../../hooks/useScrollPosition'
import { scrollToTop } from '../../lib/scroll'

export function BackToTop() {
  const visible = useScrollPosition() > 700

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      className={`fixed right-5 bottom-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-glow transition-all duration-300 hover:-translate-y-1 sm:right-8 sm:bottom-8 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUp size={20} strokeWidth={2.2} />
    </button>
  )
}
