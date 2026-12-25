import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

/** Escena 3D de la portada. Three.js se descarga aparte para no frenar la primera carga. */
export function HeroField() {
  const ref = useRef<HTMLCanvasElement>(null)
  const still = useReducedMotion()

  useEffect(() => {
    let dispose: (() => void) | undefined
    let cancelled = false
    import('./field')
      .then(({ createField }) => { if (!cancelled) dispose = createField(ref.current!, !!still) })
      .catch(() => { /* sin WebGL la portada queda sobre fondo negro */ })
    return () => { cancelled = true; dispose?.() }
  }, [still])

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 -z-10 size-full" />
}
