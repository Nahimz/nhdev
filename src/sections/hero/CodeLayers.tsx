import { useEffect, useState, type KeyboardEvent } from 'react'
import { useReducedMotion } from 'motion/react'
import { CodeBlock } from '@/components/ui/CodeBlock'
import { codeLayers } from '@/data/codeLayers'
import { projects } from '@/data/projects'
import { useLanguage } from '@/i18n/LanguageProvider'

const PAUSE = 3600 // ms que espera al terminar de escribir

/** Frontend, backend y datos con código propio. Lo recorre una vez y luego espera al visitante. */
export function CodeLayers() {
  const { t } = useLanguage()
  const { label, from, tabs } = t.hero.layers
  const still = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState(false)
  const [touched, setTouched] = useState(false)
  const layer = codeLayers[index]
  const project = projects.find((p) => p.id === layer.project)!

  const show = (i: number) => { setTyped(false); setIndex(i) }
  const select = (i: number) => { setTouched(true); if (i !== index) show(i) }

  useEffect(() => {
    if (still || touched || !typed || index === codeLayers.length - 1) return
    const timer = setTimeout(() => show(index + 1), PAUSE)
    return () => clearTimeout(timer)
  }, [still, touched, typed, index])

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    const next = (index + step + codeLayers.length) % codeLayers.length
    select(next)
    e.currentTarget.querySelectorAll('button')[next].focus()
  }

  return (
    <div data-panel className="glass @container">
      <div role="tablist" aria-label={label} className="flex gap-6 border-b border-white/10 px-5" onKeyDown={onKeyDown}>
        {codeLayers.map(({ id }, i) => (
          <button
            key={id} type="button" role="tab" id={`tab-${id}`} aria-controls="layer-panel" aria-selected={i === index} tabIndex={i === index ? 0 : -1} onClick={() => select(i)}
            className={`-mb-px min-h-12 border-b text-base transition-colors ${i === index ? 'border-accent text-snow' : 'border-transparent text-smoke hover:text-snow'}`}
          >
            {tabs[id]}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="layer-panel" aria-labelledby={`tab-${layer.id}`} className="p-5">
        <CodeBlock key={layer.id} code={layer.code} onTyped={() => setTyped(true)} />
        <p className="mt-4 text-base text-smoke">{from} <a href={`#${project.id}`} className="link text-snow">{project.name}</a></p>
      </div>
    </div>
  )
}
