import { AudioLines, Database, DatabaseZap, type LucideIcon } from 'lucide-react'

const files = import.meta.glob<string>('@/assets/logos/*.svg', { eager: true, query: '?url', import: 'default' })
const urls = Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split('/').pop()!.replace('.svg', ''), url]))

/** Tecnologías cuyo archivo no se llama como ellas. */
const aliases: Record<string, string> = { 'C#': 'csharp', 'ASP.NET Web Forms': 'dotnet', 'Bootstrap 5': 'bootstrap' }
/** Tecnologías sin logo propio. */
const generic: Record<string, LucideIcon> = { SQL: Database, 'ADO.NET': DatabaseZap, 'Web Audio API': AudioLines }

/** Logo de una marca en un solo color: toma el del texto que lo rodea. */
export function Logo({ name, className = 'size-5' }: { name: string; className?: string }) {
  const Generic = generic[name]
  if (Generic) return <Generic aria-hidden="true" className={className} />
  const url = urls[aliases[name] ?? name.toLowerCase().replaceAll(' ', '-')]
  return <span aria-hidden="true" className={`inline-block shrink-0 bg-current ${className}`} style={{ mask: `url("${url}") center / contain no-repeat` }} />
}
