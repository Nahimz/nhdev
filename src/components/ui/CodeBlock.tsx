import { useEffect, useState } from 'react'
import { animate, useReducedMotion } from 'motion/react'

const rules: [RegExp, string][] = [
  [/^\/\/.*/, 'text-smoke/70'],
  [/^"[^"]*"?/, 'text-[#d3e4bf]'],
  [/^@\w+/, 'text-[#d3e4bf]'],
  [/^(SELECT|SUM|FROM|INNER|JOIN|ON|WHERE|AND|type|onClick|layoutId|aria-pressed)\b/, 'text-accent'],
  [/^<\/?[\w.]+|^\/>|^>$/, 'text-accent'],
]
const SPEED = 90 // caracteres por segundo

/** Colorea lo justo para leer un fragmento corto. */
function highlight(line: string) {
  const parts: { text: string; className?: string }[] = []
  let rest = line
  while (rest) {
    const rule = rules.find(([pattern]) => pattern.test(rest))
    const text = rule ? rest.match(rule[0])![0] : (rest.match(/^[\w.]+|^\s+|^./)![0])
    parts.push({ text, className: rule?.[1] })
    rest = rest.slice(text.length)
  }
  return parts.map((p, i) => <span key={i} className={p.className}>{p.text}</span>)
}

/** Código que se escribe solo. El texto completo reserva el espacio y es el que leen los lectores de pantalla. */
export function CodeBlock({ code, onTyped }: { code: string; onTyped?: () => void }) {
  const still = useReducedMotion()
  const [length, setLength] = useState(still ? code.length : 0)

  useEffect(() => {
    if (still) return
    const typing = animate(0, code.length, { duration: code.length / SPEED, delay: 0.25, ease: 'linear', onUpdate: (v) => setLength(Math.round(v)), onComplete: onTyped })
    return () => typing.stop()
    // Se reinicia solo con otro código: `onTyped` cambia en cada render
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code, still])

  const lines = code.slice(0, length).split('\n')
  return (
    <pre className="grid overflow-x-auto font-mono text-[clamp(.6875rem,3.85cqi,1rem)] leading-[1.8]">
      <code className="col-start-1 row-start-1 opacity-0">{code}</code>
      <code aria-hidden="true" className="col-start-1 row-start-1">
        {lines.map((line, i) => (
          <span key={i} className="block">
            {highlight(line)}
            {i === lines.length - 1 && <span className="caret" />}
            {'\n'}
          </span>
        ))}
      </code>
    </pre>
  )
}
