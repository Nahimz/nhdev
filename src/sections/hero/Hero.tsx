import { motion } from 'motion/react'
import { ButtonLink } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'
import { fullName, networks } from '@/data/site'
import { useLanguage } from '@/i18n/LanguageProvider'
import { easeOut } from '@/lib/easing'
import { CodeLayers } from './CodeLayers'
import { HeroField } from './HeroField'

export function Hero() {
  const { t } = useLanguage()
  return (
    <section id="inicio" className="relative isolate overflow-hidden">
      <HeroField />
      <motion.div
        className="shell grid items-end gap-x-12 gap-y-12 pt-[calc(64px+min(82vw,26rem,60svh))] pb-14 lg:min-h-[max(100svh,38rem)] lg:grid-cols-[minmax(0,1fr)_27rem] lg:pt-28 lg:pb-14"
        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2, ease: easeOut }}
      >
        <div data-intro>
          <h1 className="text-[clamp(2.5rem,4.9vw,5rem)] leading-[1.04] tracking-[-.05em]">
            {fullName}{' '}<span className="block text-smoke">{t.hero.role}</span>
          </h1>
          <div className="mt-8 flex flex-wrap items-center gap-x-12 gap-y-7">
            <p className="max-w-[27em] text-[1.1875rem] text-smoke">{t.hero.summary}</p>
            <div className="flex flex-wrap gap-3">
              {networks.map(({ name, url }, i) => <ButtonLink key={name} variant={i === 0 ? 'solid' : 'line'} href={url}><Logo name={name} />{name}</ButtonLink>)}
            </div>
          </div>
        </div>
        <CodeLayers />
      </motion.div>
    </section>
  )
}
