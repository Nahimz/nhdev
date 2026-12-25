import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { brand, sectionIds } from '@/data/site'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useLanguage } from '@/i18n/LanguageProvider'
import { LanguageSwitch } from './LanguageSwitch'

export function Header() {
  const { t } = useLanguage()
  const active = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    const onPointer = (e: PointerEvent) => { if (!headerRef.current?.contains(e.target as Node)) setOpen(false) }
    addEventListener('keydown', onKey)
    addEventListener('pointerdown', onPointer)
    return () => { removeEventListener('keydown', onKey); removeEventListener('pointerdown', onPointer) }
  }, [open])

  const links = (className: (isActive: boolean) => string) =>
    sectionIds.map((id) => (
      <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)} className={className(active === id)}>
        {t.sections[id]}
      </a>
    ))

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-ink/80 backdrop-blur-lg">
      <div className="shell flex h-16 items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <a href="#inicio" className="w-fit py-3 text-[1.25rem] font-medium tracking-[-.03em]" onClick={() => setOpen(false)}>{brand}</a>
        <nav aria-label={t.a11y.mainNav} className="hidden gap-[clamp(14px,2vw,32px)] lg:flex">
          {links((on) => `py-3 text-base transition-colors ${on ? 'text-accent' : 'text-smoke hover:text-snow'}`)}
        </nav>
        <div className="-mr-2 flex items-center justify-end sm:gap-2">
          <LanguageSwitch />
          <button
            ref={toggleRef} type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu} onClick={() => setOpen(!open)}
            className="grid size-11 place-items-center lg:hidden"
          >
            {open ? <X aria-hidden="true" strokeWidth={1.5} /> : <Menu aria-hidden="true" strokeWidth={1.5} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu" aria-label={t.a11y.mainNav} className="shell absolute inset-x-0 top-full border-b border-line bg-ink pb-4 lg:hidden"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}
          >
            {links((on) => `block border-t border-line py-3.5 text-[1.375rem] font-light tracking-[-.02em] ${on ? 'text-accent' : ''}`)}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
