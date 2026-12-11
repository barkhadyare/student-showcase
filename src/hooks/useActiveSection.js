import { useEffect, useState } from 'react'

/** Tracks which section currently owns the upper part of the viewport. */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0] ?? '')
  const key = ids.join(',')

  useEffect(() => {
    const sections = key
      .split(',')
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (sections.length === 0) return

    const update = () => {
      const marker = window.scrollY + window.innerHeight * 0.35
      let current = sections[0].id

      for (const section of sections) {
        if (section.offsetTop <= marker) current = section.id
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) current = sections[sections.length - 1].id

      setActive(current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [key])

  return active
}
