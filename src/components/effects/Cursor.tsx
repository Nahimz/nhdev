import { useEffect, useRef, useState } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'

/** Puntero propio: un círculo translúcido que crece un poco sobre lo que se puede pulsar o arrastrar. */
export function Cursor() {
  return useMediaQuery('(hover: hover) and (pointer: fine)') ? <Circle /> : null
}

function Circle() {
  const ref = useRef<HTMLDivElement>(null)
  const [over, setOver] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      root.classList.add('has-cursor') // el puntero del sistema se oculta solo cuando este ya funciona
      ref.current!.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
      setVisible(true)
      setOver(e.target instanceof Element && !!e.target.closest('a, button, input, [role="slider"]'))
    }
    const onLeave = () => setVisible(false)
    addEventListener('pointermove', onMove, { passive: true })
    root.addEventListener('mouseleave', onLeave)
    return () => {
      root.classList.remove('has-cursor')
      removeEventListener('pointermove', onMove)
      root.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div ref={ref} aria-hidden="true" data-cursor className={`pointer-events-none fixed top-0 left-0 z-[100] transition-opacity duration-200 ${visible ? '' : 'opacity-0'}`}>
      <span className={`absolute size-5 -translate-1/2 rounded-full border border-white/70 bg-white/15 shadow-[0_0_0_1px_rgb(0_0_0/.35)] transition-[scale] duration-200 ${over ? 'scale-175' : ''}`} />
    </div>
  )
}
