import { fullName } from '@/data/site'
import { useLanguage } from '@/i18n/LanguageProvider'

export function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="shell">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 border-t border-line py-6 text-base text-smoke">
        <p>© {new Date().getFullYear()} {fullName}. {t.footer.rights}</p>
        <a href="#inicio" className="link py-2">{t.footer.toTop}</a>
      </div>
    </footer>
  )
}
