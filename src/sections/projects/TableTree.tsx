import { operations, relations, tables, type OperationId, type Table } from '@/data/masterGameModel'
import { useLanguage } from '@/i18n/LanguageProvider'

/** El mismo modelo para pantallas angostas: un árbol con las tablas de la operación y, debajo, las demás. */
export function TableTree({ operation }: { operation: OperationId }) {
  const { t } = useLanguage()
  const active: Table[] = operations[operation]
  const childrenOf = (table: Table, parent?: Table) =>
    active.filter((other) => other !== parent && relations.some(([a, b]) => (a === table && b === other) || (b === table && a === other)))

  const branch = (table: Table, parent?: Table) => {
    const children = childrenOf(table, parent)
    return (
      <>
        <span className="flex h-11 items-center rounded-sm bg-accent px-3.5 font-medium text-ink">{table}</span>
        {children.length > 0 && (
          <ul className="ml-4">
            {children.map((child) => <li key={child} className="tree-item">{branch(child, table)}</li>)}
          </ul>
        )}
      </>
    )
  }

  return (
    <div className="mt-7">
      <div className="min-h-[20.25rem]">{branch(active[0])}</div>
      <p className="mt-6 border-t border-line pt-4 text-base text-smoke">
        <span className="text-snow">{t.masterGame.otherTables}:</span> {tables.filter((table) => !active.includes(table)).join(', ')}.
      </p>
    </div>
  )
}
