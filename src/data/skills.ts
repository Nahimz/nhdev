import { projects, type Project } from './projects'

/** Áreas y niveles del CV. `basic` son las de nivel básico. */
export const skillGroups = [
  { id: 'programming', skills: ['C#', 'JavaScript', 'TypeScript'], basic: ['Java', 'Python', 'PHP'] },
  { id: 'frontend', skills: ['React', 'Tailwind CSS', 'Bootstrap 5', 'HTML5', 'CSS3'], basic: [] },
  { id: 'backend', skills: ['ASP.NET Web Forms', 'ADO.NET'], basic: [] },
  { id: 'databases', skills: ['SQL', 'SQL Server'], basic: ['MySQL', 'PostgreSQL', 'MariaDB', 'MongoDB'] },
  { id: 'tools', skills: ['Git', 'GitHub', 'Visual Studio', 'VS Code', 'Vite', 'Supabase', 'Cloudflare', 'Vercel'], basic: [] },
] as const

const everyProject = projects.map((p) => p.id)

/** Usos que no aparecen en la ficha del proyecto. */
const alsoUsedIn: Record<string, Project['id'][]> = {
  Git: everyProject,
  GitHub: everyProject,
  SQL: ['mastergame'],
  'Visual Studio': ['mastergame'],
  PostgreSQL: ['nefraza'], // la base de datos de Supabase
}

export const projectsUsing = (skill: string): Project[] =>
  projects.filter((p) => p.stack.includes(skill) || alsoUsedIn[skill]?.includes(p.id))
