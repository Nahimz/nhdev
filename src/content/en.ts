import type { Content } from './es'

export const en: Content = {
  a11y: {
    skip: 'Skip to projects',
    mainNav: 'Main',
    language: 'Language',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    portrait: 'Portrait of Nahim Chavez in a white shirt and black tie',
  },

  sections: {
    proyectos: 'Projects',
    tecnologias: 'Technologies',
    experiencia: 'Experience',
    'sobre-mi': 'About me',
    formacion: 'Education',
    contacto: 'Contact',
  },

  hero: {
    role: 'software developer',
    summary: 'I create the interface, code the logic and design the data. Complete software, from start to finish.',
    layers: {
      label: 'Software layers, with code from my projects',
      from: 'Code from',
      tabs: { frontend: 'Frontend', backend: 'Backend', data: 'Data' },
    },
  },

  about: {
    lead: 'I study Systems Engineering and build complete software: interface, logic and data.',
    facts: [
      { label: 'Studies', value: '8th term, UCH' },
      { label: 'Location', value: 'Lima, Peru' },
      { label: 'Languages', value: 'Spanish and intermediate English' },
    ],
  },

  projects: {
    visit: 'View live',
    code: 'View code',
    stack: 'Technologies',
    items: {
      nefraza: {
        summary: 'Perfume store live in production. It shows the catalog and takes orders through WhatsApp.',
        features: ['Panel to manage products', 'Images converted to WebP', 'Protected with RLS and CSP', 'Automatic deployment from GitHub'],
      },
      mastergame: {
        summary: 'Bookings for consoles and gaming events, with the business rules in SQL Server.',
        features: ['Three roles with page permissions', 'Payments, tax receipts and reports', 'On site or delivered', 'Salted hashes, parameterized SQL and anti-XSS'],
      },
      spinosaurus: {
        summary: 'Educational site that changes theme when you compare species.',
        features: ['Timeline with a map', 'Gallery with lightbox', 'Live audio visualizer', 'Spanish and English'],
      },
      reproductor: {
        summary: 'Music player in 3D, built without libraries.',
        features: ['3D body made with CSS', 'Keyboard, mouse or touch', 'Songs, progress and volume', 'Remembers theme and volume'],
      },
    },
  },

  storeTour: {
    page: 'Store home page, from the header to the catalog',
    steps: [
      { label: 'Choose', alt: 'Nefraza Essence catalog on a phone' },
      { label: 'Check', alt: 'Perfume page with price, availability and an order button' },
      { label: 'Order', alt: 'Order with one perfume, the total and a continue button' },
    ],
  },

  masterGame: {
    screen: 'MasterGame home page with side menu, equipment catalog and a sign-up button',
    title: '12-table model',
    hint: 'Operations',
    otherTables: 'Other tables',
    diagram: 'Diagram of the 12 MasterGame tables and how they relate',
    operations: {
      booking: { label: 'Book', note: 'Checks availability and saves the booking with its details.' },
      payment: { label: 'Pay', note: 'Takes deposits. Once paid in full, the booking is confirmed.' },
      event: { label: 'Join event', note: 'Reserves tickets and tracks the seats left.' },
      permission: { label: 'Grant access', note: 'Sets which pages each employee can open.' },
    },
  },

  themeCompare: {
    red: 'The site comparison tool in the red Tyrannosaurus theme',
    blue: 'The same comparison tool in the blue Spinosaurus theme',
    slider: 'Move the line between the two themes',
  },

  playerSpin: { slider: 'Spin the player', degrees: 'degrees' },

  skills: {
    hint: 'Choose a technology to see where I used it.',
    usedIn: 'Used in',
    basic: 'Basic level',
    tool: 'Work tool.',
    groups: { programming: 'Programming', frontend: 'Frontend', backend: 'Backend', databases: 'Databases', tools: 'Tools' },
  },

  experience: [
    {
      period: 'Nov 2026 – Present',
      title: 'Freelance web developer',
      place: 'Nefraza Essence',
      description: 'Development, launch and improvements of an online store.',
    },
    {
      period: 'Sep 2025 – Oct 2026',
      title: 'Customer service and technical support',
      place: 'Samusa Group',
      description: 'First-level support: computers, connection and management software.',
    },
    {
      period: 'Jan 2025 – Mar 2025',
      title: 'Customer service',
      place: 'Madame Crêpe',
      description: 'Service in a busy shop and help with computers and connection.',
    },
    {
      period: '2022 – 2023',
      title: 'Accounting assistant',
      place: 'A&G Chavez Asesores',
      description: 'Peruvian tax system (SUNAT), customer service and accounting records.',
    },
  ],

  education: [
    { period: '2023 – 2028, in progress', title: 'Systems and Computer Engineering', place: 'Universidad de Ciencias y Humanidades (UCH), Lima' },
    { period: '2024 – 2025', title: 'Intermediate English', place: 'Instituto Cultural Peruano Norteamericano (ICPNA)' },
  ],

  contact: {
    title: "Let's work together",
    copy: 'Copy email',
    downloadCv: 'Download CV (Spanish)',
    copied: 'Email copied.',
    copyError: 'Could not copy it. The email is',
  },

  footer: { rights: 'All rights reserved.', toTop: 'Back to top' },
}
