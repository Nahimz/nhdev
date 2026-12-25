import { languages, useLanguage } from '@/i18n/LanguageProvider'

export function LanguageSwitch() {
  const { language, setLanguage, t } = useLanguage()
  return (
    <div role="group" aria-label={t.a11y.language} className="flex">
      {languages.map(({ id, label, name }) => (
        <button
          key={id} type="button" lang={id} aria-label={name} aria-pressed={id === language} onClick={() => setLanguage(id)}
          className={`grid h-11 min-w-9 place-items-center text-base font-medium transition-colors ${id === language ? 'text-accent' : 'text-smoke hover:text-snow'}`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
