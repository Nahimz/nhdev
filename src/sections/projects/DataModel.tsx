import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { layout, operationIds, operations, relations, tables, type OperationId, type Table } from '@/data/masterGameModel'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useLanguage } from '@/i18n/LanguageProvider'
import { easeOut } from '@/lib/easing'
import { TableTree } from './TableTree'

const STEP_DELAY = 0.12 // segundos entre una tabla y la siguiente

/** MasterGame: diagrama de la base de datos que se ilumina según la operación. */
export function DataModel() {
  const { t } = useLanguage()
  const [operation, setOperation] = useState<OperationId>('booking')
  const isWide = useMediaQuery('(min-width: 1024px)')
  const { label, note } = t.masterGame.operations[operation]

  return (
    <div className="rounded-md border border-line bg-panel p-5 md:p-8">
        <h4 className="title-md font-light">{t.masterGame.title}</h4>
        <div role="group" aria-label={t.masterGame.hint} className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {operationIds.map((id) => {
            const active = id === operation
            return (
              <button
                key={id} type="button" aria-pressed={active} onClick={() => setOperation(id)}
                className={`min-h-11 rounded-sm border px-4 text-base transition-colors ${active ? 'border-accent text-accent' : 'border-line text-smoke hover:text-snow'}`}
              >
                {t.masterGame.operations[id].label}
              </button>
            )
          })}
        </div>
        {isWide ? <Diagram operation={operation} label={t.masterGame.diagram} /> : <TableTree operation={operation} />}
        <p aria-live="polite" className="mt-6 max-w-[46em] text-smoke"><strong className="font-semibold text-snow">{label}.</strong> {note}</p>
    </div>
  )
}

function Diagram({ operation, label }: { operation: OperationId; label: string }) {
  const still = useReducedMotion()
  const [seen, setSeen] = useState(false)
  const { box: [w, h], step, fontSize, cells } = layout
  const active: Table[] = operations[operation]
  const center = (t: Table) => [cells[t][0] * step[0] + w / 2, cells[t][1] * step[1] + h / 2]
  const width = Math.max(...tables.map((t) => cells[t][0])) * step[0] + w
  const height = Math.max(...tables.map((t) => cells[t][1])) * step[1] + h
  const delay = (t: Table) => (still ? 0 : active.indexOf(t) * STEP_DELAY)

  // Si no comparten fila ni columna, la línea dobla por el espacio entre columnas
  const path = (a: Table, b: Table) => {
    const [ax, ay] = center(a), [bx, by] = center(b)
    return ax === bx || ay === by ? `M${ax} ${ay}L${bx} ${by}` : `M${ax} ${ay}H${(ax + bx) / 2}V${by}H${bx}`
  }
  const activeRelations = relations
    .filter(([a, b]) => active.includes(a) && active.includes(b))
    .map(([a, b]): [Table, Table] => (active.indexOf(a) < active.indexOf(b) ? [a, b] : [b, a]))

  return (
    <motion.svg
      viewBox={`-1 -1 ${width + 2} ${height + 2}`} role="img" aria-label={label}
      className="mt-9 block h-auto w-full" onViewportEnter={() => setSeen(true)} viewport={{ once: true, amount: 0.35 }}
    >
      {relations.map(([a, b]) => <path key={a + b} d={path(a, b)} fill="none" stroke="#3a4238" strokeWidth={1.5} />)}
      {seen && activeRelations.map(([a, b]) => (
        <motion.path
          key={operation + a + b} d={path(a, b)} fill="none" stroke="var(--color-accent)" strokeWidth={1.5}
          initial={{ pathLength: still ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: Math.max(0, delay(b) - 0.2), ease: 'easeInOut' }}
        />
      ))}
      {tables.map((t) => {
        const [cx, cy] = center(t)
        const on = seen && active.includes(t)
        const rect = { x: cx - w / 2, y: cy - h / 2, width: w, height: h, rx: 4 }
        return (
          <g key={t}>
            <rect {...rect} fill="#0e120d" stroke="#3a4238" strokeWidth={1} />
            {on && (
              <motion.rect
                key={operation} {...rect} fill="var(--color-accent)" style={{ originX: 0 }}
                initial={{ scaleX: still ? 1 : 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.4, delay: delay(t), ease: easeOut }}
              />
            )}
            <text
              x={cx} y={cy} fontSize={fontSize} textAnchor="middle" dominantBaseline="central" fontWeight={on ? 600 : 400}
              style={{ fill: on ? 'var(--color-ink)' : 'var(--color-smoke)', transition: 'fill .2s', transitionDelay: on ? `${delay(t) + 0.15}s` : '0s' }}
            >
              {t}
            </text>
          </g>
        )
      })}
    </motion.svg>
  )
}
