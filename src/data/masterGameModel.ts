// Modelo de datos de MasterGame: tablas, relaciones y operaciones del diagrama

export const relations = [
  ['Permiso', 'UsuarioPermiso'],
  ['UsuarioPermiso', 'Usuario'],
  ['Usuario', 'InscripcionEvento'],
  ['InscripcionEvento', 'Evento'],
  ['Usuario', 'Reserva'],
  ['Reserva', 'Pago'],
  ['Reserva', 'EstadoReserva'],
  ['Reserva', 'Local'],
  ['Reserva', 'DetalleReserva'],
  ['DetalleReserva', 'Equipo'],
  ['Equipo', 'Categoria'],
] as const

export type Table = (typeof relations)[number][number]

/** Tablas de cada operación, en el orden en que se iluminan. Los nombres están en src/content */
export const operations = {
  booking: ['Usuario', 'Reserva', 'Local', 'EstadoReserva', 'DetalleReserva', 'Equipo'],
  payment: ['Pago', 'Reserva', 'EstadoReserva'],
  event: ['Usuario', 'InscripcionEvento', 'Evento'],
  permission: ['Usuario', 'UsuarioPermiso', 'Permiso'],
} satisfies Record<string, Table[]>

export type OperationId = keyof typeof operations
export const operationIds = Object.keys(operations) as OperationId[]

export interface Layout {
  box: [width: number, height: number]
  step: [x: number, y: number]
  fontSize: number
  /** Posición de cada tabla: [columna, fila] */
  cells: Record<Table, [number, number]>
}

export const layout: Layout = {
  box: [212, 54],
  step: [265, 98],
  fontSize: 18,
  cells: {
    Permiso: [0, 0], UsuarioPermiso: [0, 1], Usuario: [1, 1], InscripcionEvento: [1, 2],
    Evento: [1, 3], Pago: [2, 0], Reserva: [2, 1], EstadoReserva: [2, 2],
    Local: [3, 2], DetalleReserva: [3, 1], Equipo: [4, 1], Categoria: [4, 0],
  },
}

export const tables = Object.keys(layout.cells) as Table[]
