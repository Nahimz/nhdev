import type { Project } from './projects'

export type LayerId = 'frontend' | 'backend' | 'data'

/** Fragmentos reales de los repositorios públicos, uno por cada capa del software. */
export const codeLayers: { id: LayerId; project: Project['id']; code: string }[] = [
  {
    id: 'frontend',
    project: 'spinosaurus',
    code: `<button
  type="button"
  aria-pressed={id === selected}
  onClick={(e) => choose(id, e)}
>
  {id === selected && (
    <motion.span layoutId="rival" />
  )}`,
  },
  {
    id: 'backend',
    project: 'mastergame',
    code: `Db.SpEscalar("dbo.sp_CrearReserva",
  Db.P("@IdLocal", idLocal),
  Db.P("@Items", json.ToString()),
  Db.P("@FechaReserva", fecha),
  Db.P("@HoraInicio", inicio),
  Db.P("@Horas", horas),
  Db.P("@Modalidad", modalidad),
  // ...`,
  },
  {
    id: 'data',
    project: 'mastergame',
    code: `SELECT SUM(dr.Cantidad)
FROM dbo.DetalleReserva dr
INNER JOIN dbo.Reserva r
  ON r.IdReserva = dr.IdReserva
WHERE dr.IdEquipo = e.IdEquipo
  AND r.FechaReserva = @fecha
  AND @ini < r.HoraFin
  AND @fin > r.HoraInicio`,
  },
]
