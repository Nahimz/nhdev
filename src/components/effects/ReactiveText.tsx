import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

const REACH = 1.5 // alcance del efecto, en alturas de letra
const LIGHT = 300, HEAVY = 640
const SWEEP = 1900 // ms que tarda el recorrido inicial

/**
 * Las letras engordan y toman color cerca del puntero. Al entrar en pantalla el efecto
 * las recorre una vez, así también se ve en celular.
 */
export function ReactiveText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const still = useReducedMotion()

  useEffect(() => {
    if (still) return
    const root = ref.current!
    const letters = [...root.children] as HTMLElement[]
    const levels = letters.map(() => 0)
    let frame = 0, sweepStart = 0
    let pointer: { x: number; y: number } | null = null

    const draw = (now: number) => {
      const box = root.getBoundingClientRect()
      const reach = box.height * REACH
      const progress = sweepStart ? (now - sweepStart) / SWEEP : 2
      if (progress > 1.3) sweepStart = 0
      const source = pointer ?? (sweepStart ? { x: box.left + box.width * (progress * 1.3 - 0.15), y: box.top + box.height / 2 } : null)
      const boxes = letters.map((letter) => letter.getBoundingClientRect())
      let busy = !!source

      letters.forEach((letter, i) => {
        const { left, top, width, height } = boxes[i]
        const distance = source ? Math.hypot(left + width / 2 - source.x, top + height / 2 - source.y) : Infinity
        const target = Math.max(0, 1 - distance / reach) ** 1.4
        levels[i] += (target - levels[i]) * 0.16
        if (levels[i] > 0.004) busy = true
        else levels[i] = 0
        letter.style.fontWeight = String(Math.round(LIGHT + (HEAVY - LIGHT) * levels[i]))
        letter.style.color = `color-mix(in oklab, var(--color-accent) ${Math.round(levels[i] * 100)}%, var(--color-snow))`
      })
      frame = busy ? requestAnimationFrame(draw) : 0
    }
    const wake = () => { frame ||= requestAnimationFrame(draw) }

    const onMove = (e: PointerEvent) => { pointer = { x: e.clientX, y: e.clientY }; wake() }
    const onLeave = () => { pointer = null }
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      watcher.disconnect()
      sweepStart = performance.now() + 250
      wake()
    }, { threshold: 1 })

    watcher.observe(root)
    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerleave', onLeave)
    root.addEventListener('pointercancel', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      watcher.disconnect()
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', onLeave)
      root.removeEventListener('pointercancel', onLeave)
    }
  }, [still])

  return (
    <span ref={ref} aria-hidden="true">
      {[...text].map((letter, i) => <span key={i}>{letter}</span>)}
    </span>
  )
}
