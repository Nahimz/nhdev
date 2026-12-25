// Textos en español. en.ts tiene la misma forma y TypeScript avisa si falta alguno.

export const es = {
  a11y: {
    skip: 'Ir a los proyectos',
    mainNav: 'Principal',
    language: 'Idioma',
    openMenu: 'Abrir el menú',
    closeMenu: 'Cerrar el menú',
    portrait: 'Retrato de Nahim Chavez con camisa blanca y corbata negra',
  },

  sections: {
    proyectos: 'Proyectos',
    tecnologias: 'Tecnologías',
    experiencia: 'Experiencia',
    'sobre-mi': 'Sobre mí',
    formacion: 'Formación',
    contacto: 'Contacto',
  },

  hero: {
    role: 'desarrollador de software',
    summary: 'Creo la interfaz, programo la lógica y diseño los datos. Software completo, de principio a fin.',
    layers: {
      label: 'Capas del software, con código de mis proyectos',
      from: 'Código de',
      tabs: { frontend: 'Frontend', backend: 'Backend', data: 'Datos' },
    },
  },

  about: {
    lead: 'Estudio Ingeniería de Sistemas y desarrollo software completo: interfaz, lógica y datos.',
    facts: [
      { label: 'Estudios', value: '8.º ciclo, UCH' },
      { label: 'Ubicación', value: 'Lima, Perú' },
      { label: 'Idiomas', value: 'Español e inglés intermedio' },
    ],
  },

  projects: {
    visit: 'Ver en vivo',
    code: 'Ver código',
    stack: 'Tecnologías',
    items: {
      nefraza: {
        summary: 'Tienda de perfumes en producción. Muestra el catálogo y recibe pedidos por WhatsApp.',
        features: ['Panel para gestionar productos', 'Imágenes convertidas a WebP', 'Protegida con RLS y CSP', 'Despliegue automático desde GitHub'],
      },
      mastergame: {
        summary: 'Reservas de consolas y eventos gamer, con las reglas del negocio en SQL Server.',
        features: ['Tres roles con permisos por página', 'Pagos, boleta con IGV y reportes', 'En el local o a domicilio', 'Hash con sal, SQL parametrizado y anti-XSS'],
      },
      spinosaurus: {
        summary: 'Sitio educativo que cambia de tema al comparar especies.',
        features: ['Línea de tiempo con mapa', 'Galería con lightbox', 'Visualizador de audio en vivo', 'Español e inglés'],
      },
      reproductor: {
        summary: 'Reproductor de música en 3D, hecho sin librerías.',
        features: ['Cuerpo en 3D hecho con CSS', 'Teclado, ratón o pantalla táctil', 'Canciones, progreso y volumen', 'Recuerda el tema y el volumen'],
      },
    },
  },

  storeTour: {
    page: 'Página de inicio de la tienda, del encabezado al catálogo',
    steps: [
      { label: 'Elige', alt: 'Catálogo de Nefraza Essence en un celular' },
      { label: 'Revisa', alt: 'Página de un perfume con precio, disponibilidad y botón Pedir' },
      { label: 'Pide', alt: 'Pedido con un perfume, el total y el botón Continuar' },
    ],
  },

  masterGame: {
    screen: 'Página de inicio de MasterGame con menú lateral, catálogo de equipos y botón para crear cuenta',
    title: 'Modelo de 12 tablas',
    hint: 'Operaciones',
    otherTables: 'Otras tablas',
    diagram: 'Diagrama de las 12 tablas de MasterGame y sus relaciones',
    operations: {
      booking: { label: 'Reservar', note: 'Revisa la disponibilidad y guarda la reserva con su detalle.' },
      payment: { label: 'Pagar', note: 'Acepta adelantos. Con el total pagado, la reserva se confirma.' },
      event: { label: 'Inscribirse', note: 'Separa entradas y controla los cupos.' },
      permission: { label: 'Dar permisos', note: 'Define qué páginas puede abrir cada trabajador.' },
    },
  },

  themeCompare: {
    red: 'Comparador del sitio con el tema rojo del Tyrannosaurus',
    blue: 'El mismo comparador con el tema azul del Spinosaurus',
    slider: 'Mover la línea entre los dos temas',
  },

  playerSpin: { slider: 'Girar el reproductor', degrees: 'grados' },

  skills: {
    hint: 'Elige una tecnología para ver dónde la usé.',
    usedIn: 'Usada en',
    basic: 'Nivel básico',
    tool: 'Herramienta de trabajo.',
    groups: { programming: 'Programación', frontend: 'Frontend', backend: 'Backend', databases: 'Bases de datos', tools: 'Herramientas' },
  },

  experience: [
    {
      period: 'Nov. 2026 – Actualidad',
      title: 'Desarrollador web freelance',
      place: 'Nefraza Essence',
      description: 'Desarrollo, publicación y mejoras de una tienda online.',
    },
    {
      period: 'Sep. 2025 – Oct. 2026',
      title: 'Atención al cliente y soporte técnico',
      place: 'Samusa Group',
      description: 'Soporte de primer nivel: equipos, conexión y software de gestión.',
    },
    {
      period: 'Ene. 2025 – Mar. 2025',
      title: 'Atención al cliente',
      place: 'Madame Crêpe',
      description: 'Atención en un local de alta demanda y apoyo con equipos y conexión.',
    },
    {
      period: '2022 – 2023',
      title: 'Asistente contable',
      place: 'A&G Chavez Asesores',
      description: 'Sistema de SUNAT, atención a clientes y documentación contable.',
    },
  ],

  education: [
    { period: '2023 – 2028, en curso', title: 'Ingeniería de Sistemas e Informática', place: 'Universidad de Ciencias y Humanidades (UCH), Lima' },
    { period: '2024 – 2025', title: 'Inglés intermedio', place: 'Instituto Cultural Peruano Norteamericano (ICPNA)' },
  ],

  contact: {
    title: 'Trabajemos juntos',
    copy: 'Copiar correo',
    downloadCv: 'Descargar CV',
    copied: 'Correo copiado.',
    copyError: 'No se pudo copiar. El correo es',
  },

  footer: { rights: 'Todos los derechos reservados.', toTop: 'Volver arriba' },
}

export type Content = typeof es
