import { useState } from 'react'
import { ReactiveText } from '@/components/effects/ReactiveText'
import { RevealTitle } from '@/components/ui/RevealTitle'
import { Button, ButtonLink } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'
import { contact, networks } from '@/data/site'
import { useLanguage } from '@/i18n/LanguageProvider'

export function Contact() {
  const { t } = useLanguage()
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const copyEmail = () => navigator.clipboard.writeText(contact.email).then(() => setStatus('copied'), () => setStatus('error'))

  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="shell">
      <div className="border-t border-line py-[clamp(72px,9vw,136px)]">
        <RevealTitle id="contacto-titulo" text={t.contact.title} />
        <a href={`mailto:${contact.email}`} aria-label={contact.email} className="mt-8 -ml-[.04em] py-[.12em] inline-block text-[min(6.9vw,5.25rem)] leading-[1.2] font-light tracking-[-.05em] whitespace-nowrap"><ReactiveText text={contact.email} /></a>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button onClick={copyEmail}>{t.contact.copy}</Button>
          <ButtonLink variant="line" href={contact.cv} download>{t.contact.downloadCv}</ButtonLink>
          {networks.map(({ name, url }) => <ButtonLink key={name} variant="line" href={url}><Logo name={name} />{name}</ButtonLink>)}
        </div>
        <p role="status" className="mt-4 min-h-[1.55em] text-smoke">
          {status === 'copied' && t.contact.copied}
          {status === 'error' && `${t.contact.copyError} ${contact.email}`}
        </p>
      </div>
    </section>
  )
}
