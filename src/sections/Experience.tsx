import { Section } from '@/components/layout/Section'
import { Timeline } from '@/components/ui/Timeline'
import { useLanguage } from '@/i18n/LanguageProvider'

export function Experience() {
  const { t } = useLanguage()
  return <Section id="experiencia" title={t.sections.experiencia}><Timeline entries={t.experience} /></Section>
}
