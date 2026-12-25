import { useEffect, useState } from 'react'

/** Id de la sección que se está leyendo (o '' en la portada). */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState('')
  const key = ids.join()

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const line = innerHeight * 0.45
      const list = key.split(',')
      const atEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 4
      const current = list.filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line).at(-1)
      setActive(atEnd ? list.at(-1)! : (current ?? ''))
    }
    const onScroll = () => { frame ||= requestAnimationFrame(update) }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    return () => {
      removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [key])

  return active
}
