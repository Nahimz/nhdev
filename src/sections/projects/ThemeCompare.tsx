import { useRef, useState } from 'react'
import { motion, useMotionTemplate, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react'
import blue from '@/assets/spinosaurus/tema-azul.webp'
import red from '@/assets/spinosaurus/tema-rojo.webp'
import { useLanguage } from '@/i18n/LanguageProvider'

/** Spinosaurus: una línea que se arrastra separa los dos temas del sitio. */
export function ThemeCompare() {
  const { t } = useLanguage()
  const frameRef = useRef<HTMLDivElement>(null)
  const still = useReducedMotion()
  const start = still ? 50 : 100
  const touched = useRef(false)
  const split = useMotionValue(start)
  const [value, setValue] = useState(start)

  const move = (v: number) => { split.set(v); setValue(Math.round(v)) }

  // El scroll mueve la línea hasta que la persona la toma
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'end start'] })
  const fromScroll = useTransform(scrollYProgress, [0.22, 0.62], [100, 38])
  useMotionValueEvent(fromScroll, 'change', (v) => { if (!touched.current && !still) move(v) })

  const hidden = useTransform(split, (v) => 100 - v)
  const clipPath = useMotionTemplate`inset(0 ${hidden}% 0 0)`
  const left = useMotionTemplate`${split}%`
  const imageClass = 'absolute inset-0 size-full object-cover'

  return (
    <div className="shell mt-10">
      <div ref={frameRef} className="relative aspect-16/9 overflow-hidden rounded-md max-md:aspect-4/3">
        <img src={red} alt={t.themeCompare.red} width={1440} height={810} loading="lazy" className={imageClass} />
        <motion.img src={blue} alt={t.themeCompare.blue} width={1440} height={810} loading="lazy" className={imageClass} style={{ clipPath }} />
        <input
          type="range" min={0} max={100} value={value} aria-label={t.themeCompare.slider} className="split-range peer absolute inset-0 z-10 size-full"
          onChange={(e) => { touched.current = true; move(+e.target.value) }}
        />
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-snow peer-focus-visible:bg-accent" style={{ left }}>
          <span className="absolute top-1/2 left-1/2 grid size-11 -translate-1/2 place-items-center rounded-full bg-snow text-ink">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5" /></svg>
          </span>
        </motion.div>
      </div>
    </div>
  )
}
