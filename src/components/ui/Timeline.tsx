interface Entry { period: string; title: string; place: string; description?: string }

/** Lista por fechas: la usan Experiencia y Formación. */
export function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <ol className="-mt-7">
      {entries.map(({ period, title, place, description }) => (
        <li key={period + title} className="grid gap-x-8 gap-y-2 border-b border-line py-7 last:border-0 md:grid-cols-[11rem_1fr]">
          <p className="text-base leading-[1.9] text-smoke">{period}</p>
          <div>
            <h3 className="title-md">{title}</h3>
            <p className="mt-1.5">{place}</p>
            {description && <p className="mt-1 max-w-[40em] text-smoke">{description}</p>}
          </div>
        </li>
      ))}
    </ol>
  )
}
