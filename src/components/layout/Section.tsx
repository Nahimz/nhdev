import type { ReactNode } from 'react'
import { RevealTitle } from '@/components/ui/RevealTitle'
import type { SectionId } from '@/data/site'

interface Props {
  id: SectionId
  title: string
  /** Texto bajo el título, en la columna izquierda. */
  aside?: ReactNode
  children: ReactNode
}

/** Estructura común de las secciones: línea superior, título a la izquierda y contenido a la derecha. */
export function Section({ id, title, aside, children }: Props) {
  const titleId = `${id}-titulo`
  return (
    <section id={id} aria-labelledby={titleId} className="shell">
      <div className="grid gap-x-12 gap-y-10 border-t border-line py-[clamp(72px,9vw,136px)] lg:grid-cols-[4fr_8fr]">
        <div>
          <div className="lg:sticky lg:top-28">
            <RevealTitle id={titleId} text={title} />
            {aside}
          </div>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}
