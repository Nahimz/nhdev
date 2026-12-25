import portrait from '@/assets/perfil/nahim-chavez.webp'
import { Section } from '@/components/layout/Section'
import { useLanguage } from '@/i18n/LanguageProvider'

export function About() {
  const { t } = useLanguage()
  return (
    <Section id="sobre-mi" title={t.sections['sobre-mi']}>
      <div className="grid items-stretch gap-x-10 gap-y-8 md:grid-cols-[5fr_6fr]">
        <div className="flex items-end rounded-md bg-moss px-4 pt-10">
          <img src={portrait} alt={t.a11y.portrait} width={1000} height={986} loading="lazy" draggable={false} className="mx-auto w-full max-w-[26rem]" />
        </div>
        <div className="flex flex-col justify-between gap-10">
          <p className="text-[clamp(1.375rem,2vw,1.875rem)] leading-[1.3] font-light tracking-[-.025em] text-pretty">{t.about.lead}</p>
          <dl>
            {t.about.facts.map(({ label, value }) => (
              <div key={label} className="flex flex-wrap justify-between gap-x-6 border-t border-line py-3.5">
                <dt className="text-smoke">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}
