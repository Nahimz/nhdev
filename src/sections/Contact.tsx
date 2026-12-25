import { useState } from 'react'
import { RevealTitle } from '@/components/ui/RevealTitle'
import { Button, ButtonLink } from '@/components/ui/Button'
import { contact } from '@/data/site'
import { useLanguage } from '@/i18n/LanguageProvider'

export function Contact() {
  const { t } = useLanguage()
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const copyEmail = () => navigator.clipboard.writeText(contact.email).then(() => setStatus('copied'), () => setStatus('error'))

  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="shell">
      <div className="border-t border-line py-[clamp(72px,9vw,136px)]">
        <RevealTitle id="contacto-titulo" text={t.contact.title} />
        <a href={`mailto:${contact.email}`} className="link mt-10 inline-block text-[min(6.9vw,5.25rem)] leading-[1.2] font-light tracking-[-.05em] whitespace-nowrap decoration-1 [text-underline-offset:.16em]">{contact.email}</a>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button onClick={copyEmail}>{t.contact.copy}</Button>
          <ButtonLink variant="line" href={contact.cv} download>{t.contact.downloadCv}</ButtonLink>
        </div>
        <p role="status" className="mt-4 min-h-[1.55em] text-smoke">
          {status === 'copied' && t.contact.copied}
          {status === 'error' && `${t.contact.copyError} ${contact.email}`}
        </p>
      </div>
    </section>
  )
}
