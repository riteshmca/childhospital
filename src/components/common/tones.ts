import type { AccentTone } from '../../types'

export const toneClasses: Record<AccentTone, { surface: string; icon: string; ring: string }> = {
  teal: { surface: 'bg-brand-50', icon: 'text-brand-700', ring: 'ring-brand-100' },
  sky: { surface: 'bg-sky', icon: 'text-[#2f7fb8]', ring: 'ring-[#d3e9fa]' },
  coral: { surface: 'bg-coral-soft', icon: 'text-[#e06d55]', ring: 'ring-[#ffd6cc]' },
  mint: { surface: 'bg-mint', icon: 'text-brand-800', ring: 'ring-[#cfeedf]' },
  butter: { surface: 'bg-butter', icon: 'text-[#b5842a]', ring: 'ring-[#f8e3a6]' },
}
