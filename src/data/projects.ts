// Datos que no dependen del idioma. Los textos de cada proyecto están en src/content

export interface Project {
  id: 'nefraza' | 'mastergame' | 'spinosaurus' | 'reproductor'
  name: string
  site?: string
  code?: string
  /** También alimenta la sección Tecnologías. */
  stack: string[]
}

export const projects: Project[] = [
  {
    id: 'nefraza',
    name: 'Nefraza Essence',
    site: 'https://nefrazaessence.com/',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Supabase', 'Cloudflare'],
  },
  {
    id: 'mastergame',
    name: 'MasterGame',
    code: 'https://github.com/Nahimz/Mastergame',
    stack: ['C#', 'ASP.NET Web Forms', 'ADO.NET', 'SQL Server', 'JavaScript', 'Bootstrap 5'],
  },
  {
    id: 'spinosaurus',
    name: 'Spinosaurus',
    site: 'https://spinosaurus-site.vercel.app/',
    code: 'https://github.com/Nahimz/spinosaurus-site',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Motion', 'Web Audio API', 'Vercel'],
  },
  {
    id: 'reproductor',
    name: 'Reproductor3DJS',
    site: 'https://nahimz.github.io/reproductor3djs/',
    code: 'https://github.com/Nahimz/reproductor3djs',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
  },
]
