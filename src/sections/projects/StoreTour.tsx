import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import catalog from '@/assets/nefraza/catalogo.webp'
import page from '@/assets/nefraza/pagina.webp'
import order from '@/assets/nefraza/pedido.webp'
import product from '@/assets/nefraza/producto.webp'
import { useLanguage } from '@/i18n/LanguageProvider'

const screens = [catalog, product, order] // mismo orden que `storeTour.steps`

/** Nefraza: al bajar, la tienda se desplaza y el celular sigue los pasos de una compra. */
export function StoreTour() {
  return useReducedMotion() ? <StoreSteps /> : <StoreScroll />
}

function StoreSteps() {
  const { t } = useLanguage()
  return (
    <div className="shell mt-10 grid grid-cols-3 gap-4 md:gap-10">
      {t.storeTour.steps.map(({ label, alt }, i) => (
        <figure key={i}>
          <img src={screens[i]} alt={alt} width={560} height={1120} className="rounded-md" />
          <figcaption className="mt-3">{label}</figcaption>
        </figure>
      ))}
    </div>
  )
}

function StoreScroll() {
  const { t } = useLanguage()
  const { steps } = t.storeTour
  const sceneRef = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)
  const { scrollYProgress } = useScroll({ target: sceneRef, offset: ['start start', 'end end'] })
  const pageRef = useRef<HTMLImageElement>(null)
  // Recorre la captura completa, sea cual sea la altura del marco
  const pageY = useTransform(() => {
    const progress = Math.min(1, scrollYProgress.get() / 0.95)
    const page = pageRef.current
    return page ? -progress * (page.offsetHeight - page.parentElement!.offsetHeight) : 0
  })
  useMotionValueEvent(scrollYProgress, 'change', (v) => setCurrent(Math.min(screens.length - 1, Math.floor(v * screens.length))))

  const goTo = (i: number) => {
    const scene = sceneRef.current!
    const distance = scene.offsetHeight - innerHeight
    scrollTo({ top: scene.getBoundingClientRect().top + scrollY + distance * ((i + 0.5) / screens.length), behavior: 'smooth' })
  }

  return (
    <div ref={sceneRef} className="store-scene relative mt-10">
      <div className="store-stage sticky">
        <div className="shell">
            <div className="md:flex md:h-(--frame) md:gap-[clamp(16px,2.6vw,36px)]">
              <div className="min-w-0 flex-1 overflow-hidden rounded-md bg-[#f8f1e5] max-md:hidden">
                <motion.img ref={pageRef} src={page} alt={t.storeTour.page} width={1200} height={2408} className="w-full" style={{ y: pageY }} />
              </div>
              <div className="mx-auto w-[min(64vw,33svh)] overflow-hidden rounded-[24px] border-[6px] border-[#1b201a] bg-[#1b201a] md:relative md:mx-0 md:aspect-1/2 md:h-full md:w-auto">
                <motion.div className="flex md:absolute md:inset-0" animate={{ x: `-${current * 100}%` }} transition={{ type: 'spring', stiffness: 210, damping: 30 }}>
                  {steps.map(({ alt }, i) => <img key={i} src={screens[i]} alt={alt} width={560} height={1120} className="w-full shrink-0 rounded-[18px] object-cover object-top" />)}
                </motion.div>
              </div>
            </div>
            <ol className="mt-6 grid grid-cols-3 gap-x-5 [@media(max-height:520px)]:hidden">
              {steps.map(({ label }, i) => <Step key={i} label={label} index={i} active={current === i} progress={scrollYProgress} onSelect={() => goTo(i)} />)}
            </ol>
        </div>
      </div>
    </div>
  )
}

interface StepProps { label: string; index: number; active: boolean; progress: MotionValue<number>; onSelect: () => void }

function Step({ label, index, active, progress, onSelect }: StepProps) {
  const scaleX = useTransform(progress, [index / screens.length, (index + 1) / screens.length], [0, 1])
  return (
    <li>
      <button type="button" onClick={onSelect} aria-current={active ? 'step' : undefined} className={`w-full text-left transition-colors ${active ? 'text-snow' : 'text-smoke hover:text-snow'}`}>
        <span className="mb-3 block h-px bg-[#3a4238]"><motion.span className="block h-full origin-left bg-accent" style={{ scaleX }} /></span>
        {label}
      </button>
    </li>
  )
}
