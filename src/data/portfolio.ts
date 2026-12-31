import rawPortfolio from './portfolio.json';

export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface HeroFact {
  readonly label: string;
  readonly value: string;
}

export type SkillLevel = 'Básico' | 'Intermedio' | 'Avanzado' | 'Experto';

export interface SkillItem {
  readonly name: string;
  readonly level: SkillLevel;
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

export interface SectionCopy {
  readonly title: string;
  readonly summary: string;
  readonly moreLabel?: string;
  readonly ctaLabel?: string;
}

export interface PortfolioSections {
  readonly about: SectionCopy;
  readonly skills: SectionCopy;
  readonly experience: SectionCopy;
  readonly projects: SectionCopy;
  readonly education: SectionCopy;
  readonly contact: SectionCopy;
}

export interface PortfolioUiLabels {
  readonly skipLink: string;
  readonly menuButton: string;
  readonly footerEmailLabel: string;
  readonly footerTopLabel: string;
  readonly projectRepoLabel: string;
  readonly projectDemoLabel: string;
  readonly projectRoleLabel: string;
  readonly projectOutcomeLabel: string;
  readonly currentLabel: string;
}

export interface PortfolioData {
  readonly siteTitle: string;
  readonly siteDescription: string;
  readonly brandLabel: string;
  readonly name: string;
  readonly role: string;
  readonly portraitImage?: string;
  readonly heroSummary: string;
  readonly heroPrimaryCta: string;
  readonly heroSecondaryCta: string;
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
  readonly sections: PortfolioSections;
  readonly ui: PortfolioUiLabels;
}

// Los textos y cajas viven en ./portfolio.json para facilitar su edición con tools/editor.html.
// Al reemplazar datos reales, usa formato ISO YYYY-MM en startDate/endDate cuando sea posible.
export const portfolio: PortfolioData = rawPortfolio as PortfolioData;

const IMAGE_PUBLIC_PREFIX = '/images/';

/**
 * Normaliza cualquier ruta de imagen local a la URL pública `/images/<archivo>`,
 * que Astro sirve desde `Portfolio/public/images`.
 * Acepta rutas absolutas de Windows, rutas con `public/images`, `images/...`
 * y rutas ya normalizadas. Las URLs externas y data URLs se dejan intactas.
 */
export function normalizeImagePath(rawPath?: string): string | undefined {
  if (!rawPath) return undefined;
  const trimmed = rawPath.trim();
  if (!trimmed) return undefined;
  if (/^(?:data:|blob:|https?:)/i.test(trimmed)) return trimmed;

  const slashPath = trimmed.replace(/\\/g, '/');
  const publicImagesMarker = '/public/images/';
  const publicIdx = slashPath.toLowerCase().lastIndexOf(publicImagesMarker);

  let fileName: string;
  if (publicIdx >= 0) {
    fileName = slashPath.slice(publicIdx + publicImagesMarker.length);
  } else {
    const imagesMarker = /(?:^|\/)images\//i;
    const match = imagesMarker.exec(slashPath);
    fileName = match ? slashPath.slice(match.index + match[0].length) : slashPath;
  }

  fileName = fileName.replace(/^\/+/, '');
  if (!fileName) return undefined;
  return `${IMAGE_PUBLIC_PREFIX}${fileName}`;
}

/**
 * Convierte una ruta de imagen del portfolio en la URL final respetando el
 * `base` de Astro (por ejemplo `/Portfolio` en GitHub Pages).
 */
export function publicAssetUrl(
  rawPath: string | undefined,
  fallback: string,
  base = '/',
): string {
  const normalized = normalizeImagePath(rawPath);
  if (!normalized) return fallback;
  if (/^(?:data:|blob:|https?:)/i.test(normalized)) return normalized;
  const prefix = base.endsWith('/') ? base.slice(0, -1) : base;
  return prefix ? `${prefix}${normalized}` : normalized;
}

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
