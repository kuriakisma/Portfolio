export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface HeroFact {
  readonly label: string;
  readonly value: string;
}

export interface SkillItem {
  readonly name: string;
  readonly level: 'Básico' | 'Intermedio' | 'Avanzado' | 'Experto';
}

export interface SkillCategory {
  readonly title: string;
  readonly items: readonly SkillItem[];
}

export interface ExperienceItem {
  readonly role: string;
  readonly company: string;
  readonly periodLabel: string;
  readonly startDate: string;
  readonly endDate?: string;
  readonly summary: string;
  readonly technologies: readonly string[];
}

export interface ProjectItem {
  readonly title: string;
  readonly description: string;
  readonly image?: string;
  readonly stack: readonly string[];
  readonly role: string;
  readonly outcome: string;
  readonly repoUrl?: string;
  readonly liveUrl?: string;
}

export interface EducationItem {
  readonly title: string;
  readonly institution: string;
  readonly periodLabel: string;
  readonly startDate: string;
  readonly endDate?: string;
  readonly detail: string;
}

export interface ContactChannel {
  readonly label: string;
  readonly value: string;
  readonly href?: string;
}

export interface AboutInterest {
  readonly title: string;
  readonly description: string;
}

export interface PortfolioData {
  readonly siteTitle: string;
  readonly siteDescription: string;
  readonly brandLabel: string;
  readonly name: string;
  readonly role: string;
  readonly heroSummary: string;
  readonly heroFacts: readonly HeroFact[];
  readonly navigation: readonly NavItem[];
  readonly aboutParagraphs: readonly string[];
  readonly aboutMoreLabel: string;
  readonly aboutInterests: readonly AboutInterest[];
  readonly skills: readonly SkillCategory[];
  readonly experience: readonly ExperienceItem[];
  readonly projects: readonly ProjectItem[];
  readonly education: readonly EducationItem[];
  readonly contactLead: string;
  readonly email: string;
  readonly location: string;
  readonly contactChannels: readonly ContactChannel[];
  readonly sameAs: readonly string[];
  readonly footerNote: string;
}

export const portfolio: PortfolioData = {
  siteTitle: 'Juan Pérez — Desarrollador Web | Portfolio ATS',
  siteDescription:
    'Portfolio profesional optimizado para sistemas ATS y reclutamiento basado en IA. Desarrollo de interfaces accesibles con Astro, TypeScript, React y diseño minimalista.',
  brandLabel: 'Portfolio',
  name: 'Juan Pérez',
  role: 'Desarrollador Web especializado en interfaces accesibles y ATS',
  heroSummary:
    'Especialista en interfaces accesibles, rendimiento web y diseño optimizado para sistemas de seguimiento de candidatos (ATS).',
  heroFacts: [
    { label: 'Enfoque principal', value: 'Frontend, accesibilidad y rendimiento web' },
    { label: 'Tecnologías clave', value: 'TypeScript, Astro, React, HTML5, CSS3' },
    { label: 'Ubicación', value: 'Ciudad, País' },
  ],
  navigation: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Sobre mí', href: '#sobre-mi' },
    { label: 'Habilidades', href: '#habilidades' },
    { label: 'Experiencia', href: '#experiencia' },
    { label: 'Proyectos', href: '#proyectos' },
    { label: 'Educación', href: '#educacion' },
    { label: 'Contacto', href: '#contacto' },
  ],
  aboutParagraphs: [
    'Desarrollo productos digitales centrados en la experiencia del usuario y la accesibilidad. Mi enfoque combina código limpio, arquitectura sencilla y optimización para que tanto personas como sistemas de IA puedan entender mi perfil profesional sin ambigüedades.',
    'Este portfolio está construido con texto real y semántica HTML5 para maximizar la compatibilidad con ATS, sin depender de imágenes ni animaciones para transmitir información relevante.',
  ],
  aboutMoreLabel: 'Más información sobre mí',
  aboutInterests: [
    {
      title: 'Software simple, cuidado al detalle',
      description:
        'Me motiva diseñar soluciones sencillas y precisas para problemas concretos. Creo que los pequeños detalles marcan la diferencia: código claro, decisiones justificadas y una experiencia fluida para quien la utiliza.',
    },
    {
      title: 'Hardware, rendimiento y segunda vida',
      description:
        'Reparo, actualizo y ajusto ordenadores buscando exprimir al máximo cada componente. También modifico hardware y software para reutilizar equipos antiguos, alargar su vida útil y reducir el impacto ambiental.',
    },
    {
      title: 'Ingeniería inversa y mejora continua',
      description:
        'Disfruto analizando sistemas por dentro para entender cómo funcionan realmente. Desarmar una idea o herramienta existente es la base para detectar mejoras y construir alternativas más sólidas y eficientes.',
    },
    {
      title: 'Cubos de Rubik, puzles y videojuegos',
      description:
        'Resolver cubos de Rubik, acertijos lógicos, puzles y videojuegos forma parte de mi día a día. Cada reto me permite entrenar el pensamiento estructurado, la paciencia y la búsqueda de estrategias creativas.',
    },
  ],
  skills: [
    {
      title: 'Lenguajes',
      items: [
        { name: 'TypeScript', level: 'Avanzado' },
        { name: 'JavaScript (ES6+)', level: 'Avanzado' },
        { name: 'HTML5', level: 'Experto' },
        { name: 'CSS3', level: 'Experto' },
      ],
    },
    {
      title: 'Frameworks y herramientas',
      items: [
        { name: 'Astro', level: 'Intermedio' },
        { name: 'React', level: 'Intermedio' },
        { name: 'Vitest', level: 'Intermedio' },
        { name: 'Playwright', level: 'Intermedio' },
      ],
    },
    {
      title: 'Metodologías',
      items: [
        { name: 'TDD (Test-Driven Development)', level: 'Intermedio' },
        { name: 'Git', level: 'Intermedio' },
        { name: 'GitHub', level: 'Intermedio' },
        { name: 'Diseño ATS-friendly', level: 'Experto' },
      ],
    },
  ],
  // Al reemplazar datos reales, usa formato ISO YYYY-MM en startDate/endDate cuando sea posible.
  experience: [
    {
      role: 'Desarrollador Frontend',
      company: 'Empresa Ejemplo S.A.',
      periodLabel: '2023 a la fecha',
      startDate: '2023',
      summary:
        'Desarrollo de interfaces web con énfasis en accesibilidad y rendimiento. Colaboración en equipos multidisciplinarios utilizando metodologías ágiles.',
      technologies: ['TypeScript', 'React', 'Astro', 'Vitest'],
    },
    {
      role: 'Desarrollador Web Junior',
      company: 'Startup Tecnológica',
      periodLabel: '2021 a 2023',
      startDate: '2021',
      endDate: '2023',
      summary:
        'Mantenimiento y creación de landing pages y portales internos. Implementación de pruebas unitarias y de extremo a extremo.',
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'Git'],
    },
  ],
  projects: [
    {
      title: 'Sistema de gestión de tareas',
      description:
        'Aplicación web para organizar tareas personales y profesionales con filtros, etiquetas y exportación de datos.',
      stack: ['TypeScript', 'Astro', 'Vitest'],
      role: 'Desarrollo completo.',
      outcome: 'Reducción del 30% en el tiempo de organización diaria (simulado).',
    },
    {
      title: 'Portafolio ATS-friendly',
      description:
        'Este mismo sitio, construido para maximizar la descubribilidad en sistemas de reclutamiento por IA y ATS.',
      stack: ['Astro', 'TypeScript', 'Playwright', 'Diseño minimalista'],
      role: 'Diseño y desarrollo.',
      outcome: 'Estructura semántica válida y lista para indexación.',
    },
    {
      title: 'Proyecto de ejemplo 3',
      description:
        'Panel ligero de seguimiento técnico con métricas claras, navegación accesible y diseño responsive.',
      stack: ['TypeScript', 'React', 'CSS3'],
      role: 'Frontend.',
      outcome: 'Ejemplo pendiente de reemplazar con caso real.',
    },
    {
      title: 'Proyecto de ejemplo 4',
      description:
        'Herramienta web para documentar procesos internos con búsqueda rápida y estructura semántica limpia.',
      stack: ['Astro', 'HTML5', 'Playwright'],
      role: 'Diseño y desarrollo.',
      outcome: 'Ejemplo pendiente de reemplazar con caso real.',
    },
    {
      title: 'Proyecto de ejemplo 5',
      description:
        'Aplicación de utilidades para analizar rendimiento web, contraste de color y calidad de marcado.',
      stack: ['JavaScript', 'CSS3', 'Vitest'],
      role: 'Desarrollo completo.',
      outcome: 'Ejemplo pendiente de reemplazar con caso real.',
    },
    {
      title: 'Proyecto de ejemplo 6',
      description:
        'Catálogo modular de componentes reutilizables enfocado en accesibilidad de teclado y mantenimiento.',
      stack: ['TypeScript', 'React', 'ARIA'],
      role: 'Arquitectura UI.',
      outcome: 'Ejemplo pendiente de reemplazar con caso real.',
    },
  ],
  education: [
    {
      title: 'Ingeniería en Sistemas Computacionales',
      institution: 'Universidad Ejemplo',
      periodLabel: '2018 a 2022',
      startDate: '2018',
      endDate: '2022',
      detail: 'Énfasis en desarrollo de software y bases de datos.',
    },
    {
      title: 'Certificación en Accesibilidad Web',
      institution: 'Organización Ejemplo',
      periodLabel: '2023',
      startDate: '2023',
      detail: 'WCAG 2.1, ARIA y diseño inclusivo.',
    },
  ],
  contactLead: '¿Tienes un proyecto en mente? Escríbeme.',
  email: 'juan.perez@ejemplo.com',
  location: 'Ciudad, País',
  contactChannels: [
    {
      label: 'Correo',
      value: 'juan.perez@ejemplo.com',
      href: 'mailto:juan.perez@ejemplo.com',
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/juanperez',
      href: 'https://linkedin.com/in/juanperez',
    },
    {
      label: 'GitHub',
      value: 'github.com/juanperez',
      href: 'https://github.com/juanperez',
    },
    {
      label: 'Ubicación',
      value: 'Ciudad, País',
    },
  ],
  sameAs: ['https://linkedin.com/in/juanperez', 'https://github.com/juanperez'],
  footerNote: 'Portfolio profesional — código limpio, accesibilidad y rendimiento web.',
};

export interface PostalAddressJsonLd {
  readonly '@type': 'PostalAddress';
  readonly name: string;
}

export interface OrganizationJsonLd {
  readonly '@type': 'Organization';
  readonly name: string;
}

export interface EducationalOrganizationJsonLd {
  readonly '@type': 'EducationalOrganization';
  readonly name: string;
}

export interface PersonJsonLd {
  readonly '@context': 'https://schema.org';
  readonly '@type': 'Person';
  readonly name: string;
  readonly url?: string;
  readonly jobTitle: string;
  readonly description: string;
  readonly email: string;
  readonly address: PostalAddressJsonLd;
  readonly worksFor?: OrganizationJsonLd;
  readonly alumniOf: readonly EducationalOrganizationJsonLd[];
  readonly knowsAbout: readonly string[];
  readonly sameAs: readonly string[];
}

export function buildPersonJsonLd(data: PortfolioData, url?: string): PersonJsonLd {
  const knowsAbout = data.skills.flatMap((category) =>
    category.items.map((item) => item.name),
  );
  const currentJob = data.experience.find((job) => !job.endDate);
  const alumniOf: EducationalOrganizationJsonLd[] = data.education.map((item) => ({
    '@type': 'EducationalOrganization',
    name: item.institution,
  }));

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: data.name,
    ...(url ? { url } : {}),
    jobTitle: data.role,
    description: data.heroSummary,
    email: `mailto:${data.email}`,
    address: {
      '@type': 'PostalAddress',
      name: data.location,
    },
    ...(currentJob
      ? {
          worksFor: {
            '@type': 'Organization',
            name: currentJob.company,
          },
        }
      : {}),
    alumniOf,
    knowsAbout,
    sameAs: data.sameAs,
  };
}
