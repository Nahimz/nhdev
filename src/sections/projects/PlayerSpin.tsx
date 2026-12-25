import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react'
import sheet from '@/assets/reproductor/giro-36.webp'
import { useLanguage } from '@/i18n/LanguageProvider'

// Hoja de 6 × 6 con el reproductor capturado cada 10 grados
const FRAMES = 36, COLUMNS = 6, WIDTH = 440, HEIGHT = 688, DEGREES = 360 / FRAMES
const DRAG_SPEED = 0.7 // grados por píxel
const arrows: Record<string, number> = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }

/** Reproductor3DJS: gira con el scroll, al arrastrarlo o con las flechas. */
export function PlayerSpin() {
  const { t } = useLanguage()
  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imageRef = useRef<HTMLImageElement | null>(null)
  const inertia = useRef<{ stop: () => void } | null>(null)
  const still = useReducedMotion()
  const [degrees, setDegrees] = useState(0)

  const { scrollYProgress } = useScroll({ target: stageRef, offset: ['start end', 'end start'] })
  const fromScroll = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [-230, 230])
  const byHand = useMotionValue(0)
  const frame = useTransform(() => {
    const turn = Math.round((fromScroll.get() + byHand.get()) / DEGREES)
    return ((turn % FRAMES) + FRAMES) % FRAMES
  })

  const draw = (index: number) => {
    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx || !imageRef.current) return
    ctx.clearRect(0, 0, WIDTH, HEIGHT)
    ctx.drawImage(imageRef.current, (index % COLUMNS) * WIDTH, Math.floor(index / COLUMNS) * HEIGHT, WIDTH, HEIGHT, 0, 0, WIDTH, HEIGHT)
    setDegrees(index * DEGREES)
  }
  useMotionValueEvent(frame, 'change', draw)

  // La hoja se descarga al acercarse a la sección
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const image = new Image()
      image.src = sheet
      image.decode().then(() => { imageRef.current = image; draw(frame.get()) }).catch(() => {})
    }, { rootMargin: '900px' })
    observer.observe(stageRef.current!)
    return () => observer.disconnect()
  }, [])

  const onKeyDown = (e: KeyboardEvent) => {
    const direction = arrows[e.key]
    if (!direction) return
    e.preventDefault()
    inertia.current?.stop()
    byHand.set(byHand.get() + direction * DEGREES)
  }

  return (
    <div className="shell mt-10">
      <motion.div
        ref={stageRef} role="slider" tabIndex={0} aria-label={t.playerSpin.slider} aria-valuemin={0} aria-valuemax={350} aria-valuenow={degrees} aria-valuetext={`${degrees} ${t.playerSpin.degrees}`}
        className="relative isolate cursor-grab touch-pan-y overflow-hidden rounded-md bg-[#8f9c88] py-8 text-ink/10 select-none active:cursor-grabbing"
        onKeyDown={onKeyDown}
        onPointerDown={() => inertia.current?.stop()}
        onPan={(_, info) => byHand.set(byHand.get() + info.delta.x * DRAG_SPEED)}
        onPanEnd={(_, info) => {
          if (!still) inertia.current = animate(byHand, byHand.get(), { type: 'inertia', velocity: info.velocity.x * DRAG_SPEED, timeConstant: 420 })
        }}
      >
        <span aria-hidden="true" className="absolute inset-0 -z-10 grid place-items-center text-[min(27vw,24rem)] leading-none font-light tracking-[-.06em] tabular-nums">{String(degrees).padStart(3, '0')}°</span>
        <canvas ref={canvasRef} width={WIDTH} height={HEIGHT} className="mx-auto block h-auto w-[min(400px,68vw)]" />
      </motion.div>
    </div>
  )
}
