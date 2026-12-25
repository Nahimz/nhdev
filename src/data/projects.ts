// Datos que no dependen del idioma. Los textos de cada proyecto están en src/content

export interface Project {
  id: 'nefraza' | 'mastergame' | 'spinosaurus' | 'reproductor'
  name: string
  /** Tono tomado de la identidad del proyecto, para su título. */
  color: string
  site?: string
  code?: string
  /** También alimenta la sección Tecnologías. */
  stack: string[]
}

export const projects: Project[] = [
  {
    id: 'nefraza',
    name: 'Nefraza Essence',
    color: '#e2c48f',
    site: 'https://nefrazaessence.com/',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Supabase', 'Cloudflare'],
  },
  {
    id: 'mastergame',
    name: 'MasterGame',
    color: '#f07a80',
    code: 'https://github.com/Nahimz/Mastergame',
    stack: ['C#', 'ASP.NET Web Forms', 'ADO.NET', 'SQL Server', 'JavaScript', 'Bootstrap 5'],
  },
  {
    id: 'spinosaurus',
    name: 'Spinosaurus',
    color: '#8cbfe6',
    site: 'https://spinosaurus-site.vercel.app/',
    code: 'https://github.com/Nahimz/spinosaurus-site',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Motion', 'Web Audio API', 'Vercel'],
  },
  {
    id: 'reproductor',
    name: 'Reproductor3DJS',
    color: '#a9c79a',
    site: 'https://nahimz.github.io/reproductor3djs/',
    code: 'https://github.com/Nahimz/reproductor3djs',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
  },
]
