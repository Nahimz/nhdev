# Nhdev

Portafolio de Nahim Chavez, desarrollador de software. Disponible en español e inglés.

Hecho con React, TypeScript, Vite, Tailwind CSS, Motion y Three.js.

## Cómo abrirlo

```bash
npm install
npm run dev      # desarrollo, en http://localhost:5173
npm run build    # revisa los tipos y genera la versión final en dist/
npm run preview  # abre la versión final
```

## Estructura

```text
public/              CV, favicon e portada para compartir
src/
  App.tsx            orden de las secciones
  assets/            tipografías, logos e imágenes, una carpeta por proyecto
  components/
    effects/         puntero propio
    layout/          cabecera, estructura de sección, idioma y pie de página
    ui/              botones, títulos, logos, lista por fechas y código que se escribe solo
  content/           textos en español (es.ts) y en inglés (en.ts)
  data/              datos sin idioma: enlaces, proyectos y tecnologías
  hooks/             sección activa y consultas de pantalla
  i18n/              idioma elegido, guardado entre visitas
  sections/          una por cada entrada del menú
    hero/            portada, relieve 3D (field.ts) y fragmentos de código
    projects/        proyectos y sus demostraciones
  styles/            colores, estilos base y componentes
```

## Cambiar el contenido

| Qué | Dónde |
| --- | --- |
| Cualquier texto | `src/content/es.ts` y `src/content/en.ts` |
| Correo, CV, LinkedIn y GitHub | `src/data/site.ts` |
| Enlaces y tecnologías de los proyectos | `src/data/projects.ts` |
| Tecnologías por área y nivel | `src/data/skills.ts` |
| Código de la portada | `src/data/codeLayers.ts` |
| Colores y tipografías | `src/styles/theme.css` |

Los dos idiomas tienen la misma forma: si falta un texto en inglés, `npm run build` avisa.

**Tecnología nueva:** agrégala en `skills.ts` y guarda su logo en `src/assets/logos` con el mismo nombre
en minúsculas y con guiones (`VS Code` → `vs-code.svg`).

**Proyecto nuevo:** agrega sus datos en `projects.ts`, sus textos en los dos idiomas y su
demostración en `demos`, dentro de `sections/projects/Projects.tsx`.

## Publicar

El sitio está preparado para Vercel: [vercel.json](vercel.json) define los encabezados de seguridad (CSP) y la caché.
Conecta el repositorio y cada `git push` a la rama principal publica la nueva versión.

Si cambia la dirección del sitio, actualízala en `.env` (`VITE_SITE_URL`).
