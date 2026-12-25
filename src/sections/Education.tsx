import { Section } from '@/components/layout/Section'
import { Timeline } from '@/components/ui/Timeline'
import { useLanguage } from '@/i18n/LanguageProvider'

export function Education() {
  const { t } = useLanguage()
  return <Section id="formacion" title={t.sections.formacion}><Timeline entries={t.education} /></Section>
}
