import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'
import type { Project } from '@/data/projects'
import { useLanguage } from '@/i18n/LanguageProvider'
import { ProjectTitle } from './ProjectTitle'

/** Estructura común de los proyectos: presentación, demostración y ficha. */
export function ProjectLayout({ project, children }: { project: Project; children: ReactNode }) {
  const { t } = useLanguage()
  const { summary, features } = t.projects.items[project.id]
  const titleId = `${project.id}-titulo`

  return (
    <article id={project.id} aria-labelledby={titleId} className="min-w-0 py-[clamp(56px,6.5vw,96px)]">
      <header className="shell grid items-end gap-x-12 gap-y-6 lg:grid-cols-[1fr_auto]">
        <div>
          <ProjectTitle id={titleId} name={project.name} color={project.color} />
          <p className="mt-2 max-w-[36em] text-[1.1875rem] text-smoke">{summary}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {project.site && <ButtonLink href={project.site}>{t.projects.visit}<ArrowUpRight aria-hidden="true" className="size-4" /></ButtonLink>}
          {project.code && <ButtonLink variant="line" href={project.code}>{t.projects.code}</ButtonLink>}
        </div>
      </header>
      {children}
      <div className="shell mt-10">
        <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((text) => <li key={text} className="border-t border-line pt-4 text-balance">{text}</li>)}
        </ul>
        <ul aria-label={t.projects.stack} className="mt-9 flex flex-wrap gap-x-8 gap-y-4 text-smoke">
          {project.stack.map((name) => <li key={name} className="flex items-center gap-2.5"><Logo name={name} className="size-6 text-snow" />{name}</li>)}
        </ul>
      </div>
    </article>
  )
}
