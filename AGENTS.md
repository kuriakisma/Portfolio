# AGENTS.md — Software Development Principles

## 1. Engineering Philosophy

Follow sustainable software development principles.

Prioritize:
- Simplicity over unnecessary abstraction.
- Readability over cleverness.
- Explicit behavior over implicit behavior.
- High cohesion and low coupling.
- Maintainability over premature optimization.
- Continuous refactoring.
- Automated feedback.
- High rank ATS filtering bypass

Do not implement speculative functionality.

## 2. Test-Driven Development

Use the Red-Green-Refactor cycle when developing testable behavior.

1. Write a failing test describing the expected behavior.
2. Run the test and verify that it fails for the expected reason.
3. Implement the minimum code necessary to make it pass.
4. Run the tests again.
5. Refactor while keeping all tests green.

Do not write tests merely to increase coverage percentages.

Tests must provide meaningful protection against regressions.

## 3. Design Principles

Apply these principles pragmatically:

- Single Responsibility Principle.
- High cohesion.
- Low coupling.
- Principle of Least Surprise.
- Explicit domain types.
- Avoid duplicated logic.
- Prefer composition when appropriate.
- ATS standards

Do not introduce abstractions without a concrete reason.

Do not apply SOLID mechanically.

## 4. TypeScript

- Enable strict type checking.
- Avoid `any`.
- Prefer explicit and meaningful types.
- Model domain concepts using appropriate interfaces and types.
- Avoid unnecessary type assertions.
- Handle optional values explicitly.

## 5. Testing

Use:
- Vitest for unit and component-level behavior.
- Playwright for important browser workflows.
- Astro diagnostics and production builds.

Run relevant tests after every meaningful change.

Never claim that a test passed without actually executing it.

## 6. Refactoring

Refactor continuously.

Look for:
- Duplicated code.
- Poor naming.
- Excessive coupling.
- Low cohesion.
- Unnecessary complexity.
- Unclear responsibilities.
- Misleading abstractions.

Refactoring must preserve existing observable behavior.

Do not combine unrelated refactoring with feature implementation.

## 7. Incremental Development

Work in small, independently verifiable increments.

Before implementing a task:
1. Understand the requirement.
2. Identify expected behavior.
3. Identify relevant existing code.
4. Determine the simplest viable solution.
5. Define appropriate verification.

After implementation:
1. Run relevant tests.
2. Run TypeScript checks.
3. Run production build when appropriate.
4. Review the resulting changes.

## 8. Agent Responsibility

You are responsible for implementation, not inventing requirements.

If a requirement is ambiguous:
- Identify the ambiguity.
- Explain the available interpretations.
- Ask before making consequential assumptions.

Do not invent personal information or professional qualifications.

Do not claim successful validation without evidence.

## 9. Git Discipline

- Make focused changes.
- Use descriptive commit messages.
- Avoid unrelated modifications.
- Review diffs before committing.
- Never commit secrets, credentials or generated build artifacts.

## 11. Sistema de Diseño y Arquitectura del Portfolio

### Configuración centralizada
La apariencia global del sitio se controla desde un único archivo de configuración:

- `src/config/design.ts` — Tokens de diseño (tipografía, colores, contraste de texto y footer oscuro, espaciado, radios, sombras, breakpoints y contenedor).
- `src/styles/globals.css` — Variables CSS mapeadas y verificadas contra `design.ts`, reset base, layout de dos columnas con líneas divisorias, estilos de impresión ATS y footer oscuro `#111827`.

Para cambiar la tipografía o paleta del sitio, edita `design.ts` y sincroniza los mismos valores en las variables CSS de `globals.css` (verificado por `src/data/portfolio.test.ts`). No modifiques estilos dispersos por componentes.

### Filosofía de diseño visual
- Tema minimalista, fondo blanco (`#ffffff`), un solo color de acento (`#2563eb`) y footer oscuro (`#111827`) como ancla visual de alto contraste al cierre de la página.
- Espacio en blanco generoso, tipografía sans-serif legible (`Inter` con fallbacks del sistema) y líneas arquitectónicas en lugar de tarjetas redondeadas repetitivas.
- Sin sombras pesadas, sin degradados complejos, sin skill bars decorativas que dificulten la lectura ATS.
- Todo el contenido profesional debe estar como texto real en el HTML, no exclusivamente dentro de imágenes, SVG, iconos o canvas.
- Identidad visual basada en el cubo de Rubik: logo SVG estático resuelto (rojo `#c9272c`, blanco `#f4f1e8`, azul `#2459b5`) en `public/logo.svg` y cubo 3D animado en `src/components/RubiksCube.astro` con carga diferida de Three.js y fallback automático al SVG.

### Arquitectura de archivos
- `src/pages/` — páginas del sitio (`index.astro`).
- `src/layouts/` — diseños reutilizables (`Layout.astro` con header, nav, `<slot />`, JSON-LD `Person` y footer oscuro).
- `src/components/` — componentes de interfaz aislados (`RubiksCube.astro`).
- `src/data/` — datos tipados del portfolio (`portfolio.ts`) y pruebas unitarias (`portfolio.test.ts`).
- `src/config/` — tokens de diseño (`design.ts`).
- `src/styles/` — estilos globales, container queries, `@media print` y variables CSS (`globals.css`).
- `src/three.d.ts` — declaraciones mínimas de tipos para Three.js.
- `public/` — assets estáticos (`logo.svg`).
- `tests/` — pruebas end-to-end (Playwright en 10 viewports de `320px` a `1920px`).

### Estándares ATS y semántica
- HTML5 semántico: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<address>`, `<footer>`.
- Metadatos estructurados JSON-LD (`@type: "Person"`) generados desde `src/data/portfolio.ts`.
- Jerarquía de títulos: un solo `<h1>` por página (hero), `<h2>` en secciones, `<h3>` en subsecciones.
- Enlaces de navegación con `href` reales y texto descriptivo.
- Contacto directo mediante `mailto:` y enlaces externos verificables, sin formulario placeholder.
- Skip link de accesibilidad (`Saltar al contenido principal`).

### Carpeta descartada
- `discarded-ideas/` — prototipos y pruebas no utilizadas (favicons, componentes descartados). Nunca se commitea ni se sube a GitHub. Está listada en `.gitignore`.

## Git Ignore & Repository Hygiene

- Maintain a project-specific `.gitignore`.
- Never commit `node_modules/`, build output, caches, temporary files or local environment files.
- Keep `package-lock.json` tracked.
- Keep source code, project documentation, agent instructions and GitHub Actions workflows tracked.
- Never store credentials, API keys, access tokens or private certificates in the repository.
- Keep `.env.example` with placeholder values whenever environment variables are required.
- Do not blindly add files or directories to `.gitignore` without understanding their purpose.
- Review `git status --ignored` when investigating repository hygiene.
- Before every commit, verify that no secrets, generated files or unintended personal information are included.

## 10. Definition of Done

A task is complete only when:

- Its expected behavior is implemented.
- Relevant tests pass.
- TypeScript checks pass.
- No new unexplained warnings or errors remain.
- The implementation is understandable.
- Documentation is updated when necessary.
- The changes have been reviewed.

## ATS & AI Recruitment Optimization

The portfolio must be designed to maximize professional discoverability and compatibility with modern Applicant Tracking Systems (ATS) and AI-powered recruitment screening tools. Use clear, semantic HTML5, logical heading hierarchies, descriptive section titles, machine-readable content, consistent technical terminology, and structured metadata. Present technical skills, programming languages, frameworks, tools, methodologies, certifications, and project experience using explicit, industry-standard names rather than vague descriptions or decorative skill indicators. Ensure all relevant professional information is available as actual text in the rendered HTML, not exclusively inside images, animations, icons, or canvas elements. Structure project descriptions to communicate technologies used, technical challenges, responsibilities, implementation details, and verifiable outcomes. Optimize metadata, page titles, descriptions, internal navigation, and structured data for search engines and AI-based information retrieval. Maintain accessibility, fast loading, responsive rendering, and a logical document structure. The objective is to make the portfolio easy for both human recruiters and AI systems to parse, understand, index, and accurately associate with relevant technical job requirements, without keyword stuffing, fabricated qualifications, misleading claims, or manipulative SEO practices.

## 12. Habilidades de diseño frontend de Hermes (project-local)

Habilidades instaladas, auditadas y confiables para este repositorio bajo `.hermes/skills/`:

| Habilidad | Origen | Licencia | Archivos |
|---|---|---|---|
| `frontend-design` | https://github.com/anthropics/skills | Apache 2.0 (`LICENSE.txt`) | `SKILL.md`, `LICENSE.txt` |
| `frontend-design-direction` | https://github.com/affaan-m/ecc | MIT | `SKILL.md`, `scripts/check-evidence.js` |

Estado: `hermes skills trust` ejecutado sobre este repositorio; las 2 habilidades de proyecto cargan con precedencia sobre las del perfil en sesiones iniciadas dentro del repo.

Habilidad instalada en el perfil de Hermes pero NO incorporada al repositorio por falta de licencia explícita: `web-design-guidelines` (https://github.com/vercel-labs/agent-skills, vercel-labs). Escáner de habilidades: veredicto SAFE. No se copió a `.hermes/skills/`; la revisión de interfaz se rige por `docs/development/RESPONSIVE_DESIGN.md` y los estándares públicos de W3C y MDN.

Antes de crear cualquier interfaz de usuario, el agente debe:

1. Entender el propósito y la audiencia.
2. Consultar las Directrices de Marca (`docs/brand/`) y la guía de dirección de diseño.
3. Establecer una dirección visual coherente.
4. Definir reglas de tipografía, color, espaciado y layout (`src/config/design.ts`, `src/styles/globals.css`).
5. Considerar jerarquía, principios de Gestalt, contraste y alineación.
6. Identificar qué hace distintivo el diseño.
7. Revisar la propuesta contra patrones genéricos de diseño generado por IA.

No se generan automáticamente: degradados púrpura y blobs decorativos; tarjetas con bordes redondos repetitivas; secciones de héroe sobredimensionadas; animaciones innecesarias; combinaciones de color al azar; composiciones genéricas de landing de SaaS; elementos decorativos sin propósito funcional. Cada decisión de diseño debe justificarse por el contenido del portfolio, su personalidad y sus objetivos profesionales.

## 13. Estándares de diseño responsive y accesibilidad

- Dirección visual: `docs/brand/DESIGN_DIRECTION.md`.
- Diseño responsive: `docs/development/RESPONSIVE_DESIGN.md` (breakpoints, mobile-first, container queries, validación en 10 viewportes de 320px a 1920px).
- Objetivo de accesibilidad: WCAG 2.2 AA. No se declara conformidad sin verificación.
- Todo el contenido profesional como texto real en HTML (compatibilidad con ATS y sistemas de IA).
