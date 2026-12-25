import type { ReactNode } from 'react'
import masterGameScreen from '@/assets/mastergame/inicio.webp'
import { RevealTitle } from '@/components/ui/RevealTitle'
import { projects, type Project } from '@/data/projects'
import { useLanguage } from '@/i18n/LanguageProvider'
import { DataModel } from './DataModel'
import { PlayerSpin } from './PlayerSpin'
import { ProjectLayout } from './ProjectLayout'
import { StoreTour } from './StoreTour'
import { ThemeCompare } from './ThemeCompare'

export function Projects() {
  const { t } = useLanguage()

  /** Cada proyecto se muestra con una demostración propia. */
  const demos: Record<Project['id'], ReactNode> = {
    nefraza: <StoreTour />,
    mastergame: (
      <div className="shell mt-10 grid gap-4">
        <img src={masterGameScreen} alt={t.masterGame.screen} width={1500} height={744} loading="lazy" className="w-full rounded-md border border-line object-cover object-[72%_0] max-md:aspect-4/3" />
        <DataModel />
      </div>
    ),
    spinosaurus: <ThemeCompare />,
    reproductor: <PlayerSpin />,
  }

  return (
    <section id="proyectos" aria-labelledby="proyectos-titulo">
      <div className="shell"><div className="border-t border-line pt-[clamp(72px,9vw,136px)]"><RevealTitle id="proyectos-titulo" text={t.sections.proyectos} /></div></div>
      {projects.map((p) => <ProjectLayout key={p.id} project={p}>{demos[p.id]}</ProjectLayout>)}
    </section>
  )
}
