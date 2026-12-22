import { useEffect, useState } from 'react'
import type { SectionId } from '../types'

/** Returns the id of the section currently nearest the top of the viewport. */
export function useActiveSection(sectionIds: SectionId[], offset = 120) {
  const [active, setActive] = useState<SectionId>(sectionIds[0])
  const idsKey = sectionIds.join('|')

  useEffect(() => {
    const ids = idsKey.split('|') as SectionId[]
    let frame = 0

    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        let current = ids[0]
        for (const id of ids) {
          const element = document.getElementById(id)
          if (element && element.getBoundingClientRect().top - offset <= 0) current = id
        }
        const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4
        setActive(atBottom ? ids[ids.length - 1] : current)
      })
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [idsKey, offset])

  return active
}
