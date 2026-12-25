export const brand = 'Nhdev'
export const fullName = 'Nahim Chavez'

export const contact = {
  email: 'nahimchavez7@gmail.com',
  cv: './cv/Nahim_Chavez_CV.pdf',
}

export const networks = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/nahimchavez/' },
  { name: 'GitHub', url: 'https://github.com/Nahimz' },
]

/** Secciones en orden. El menú y los títulos usan el mismo texto: `sections` en src/content. */
export const sectionIds = ['proyectos', 'tecnologias', 'sobre-mi', 'experiencia', 'formacion', 'contacto'] as const
export type SectionId = (typeof sectionIds)[number]
