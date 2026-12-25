import { useState } from 'react'
import { Section } from '@/components/layout/Section'
import { Logo } from '@/components/ui/Logo'
import { projectsUsing, skillGroups } from '@/data/skills'
import { useLanguage } from '@/i18n/LanguageProvider'

const isBasic = (name: string) => skillGroups.some((g) => (g.basic as readonly string[]).includes(name))

/** Las cinco áreas del CV. Al elegir una tecnología se ve su nivel y en qué proyectos se usó. */
export function Skills() {
  const { t } = useLanguage()
  const [selected, setSelected] = useState<string | null>(null)
  const toggle = (name: string) => setSelected(selected === name ? null : name)

  return (
    <Section
      id="tecnologias" title={t.sections.tecnologias}
      aside={<div aria-live="polite" className="mt-6 min-h-[4.75rem] max-w-[22em] text-smoke">{selected ? <SkillNote name={selected} /> : <p>{t.skills.hint}</p>}</div>}
    >
      <div className="-mt-7">
        {skillGroups.map(({ id, skills, basic }) => (
          <div key={id} className="grid gap-x-8 gap-y-3 border-b border-line py-7 last:border-0 md:grid-cols-[11rem_1fr]">
            <h3 className="title-md">{t.skills.groups[id]}</h3>
            <div>
              <SkillList names={skills} selected={selected} onToggle={toggle} />
              {basic.length > 0 && (
                <>
                  <p className="mt-5 text-base text-smoke">{t.skills.basic}</p>
                  <SkillList names={basic} selected={selected} onToggle={toggle} />
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

function SkillList({ names, selected, onToggle }: { names: readonly string[]; selected: string | null; onToggle: (name: string) => void }) {
  return (
    <ul className="flex flex-wrap gap-x-9">
      {names.map((name) => (
        <li key={name}>
          <button type="button" aria-pressed={selected === name} onClick={() => onToggle(name)} className={`flex min-h-11 items-center gap-3 transition-colors ${selected === name ? 'text-accent' : 'hover:text-accent'}`}>
            <Logo name={name} className="size-6" />{name}
          </button>
        </li>
      ))}
    </ul>
  )
}

function SkillNote({ name }: { name: string }) {
  const { t } = useLanguage()
  const used = projectsUsing(name)
  return (
    <p>
      <span className="text-snow">{name}.</span> {isBasic(name) && `${t.skills.basic}. `}
      {used.length > 0 && (
        <>
          {t.skills.usedIn}{' '}
          {used.map((p, i) => <span key={p.id}>{i > 0 && ', '}<a href={`#${p.id}`} className="link text-snow">{p.name}</a></span>)}.
        </>
      )}
      {used.length === 0 && !isBasic(name) && t.skills.tool}
    </p>
  )
}
