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

- `src/config/design.ts` — Tokens de diseño (tipografía, colores, espaciado, radios, sombras, breakpoints).
- `src/styles/globals.css` — Variables CSS mapeadas desde `design.ts`, reset base, utilidades (`.container`, `.card`, `.btn`, `.skill-bar`) y estilos de layout.

Para cambiar la tipografía del sitio, edita `design.ts` (campos `fonts.heading` y `fonts.body`) y sincroniza los mismos valores en las variables CSS `--font-heading` y `--font-body` de `globals.css`. No modifiques estilos dispersos por componentes.

### Filosofía de diseño visual
- Tema minimalista, fondo blanco o bright (colores claros).
- Espacio en blanco generoso, tipografía sans-serif legible, un solo color de acento.
- Sin sombras pesadas, sin degradados complejos, sin skill bars decorativas que dificulten la lectura ATS.
- Todo el contenido profesional debe estar como texto real en el HTML, no exclusivamente dentro de imágenes, SVG, iconos o canvas.

### Arquitectura de archivos
- `src/pages/` — páginas del sitio (p. ej. `index.astro`).
- `src/layouts/` — diseños reutilizables (`Layout.astro` con header, nav, footer y `<slot />`).
- `src/components/` — componentes de interfaz aislados.
- `src/styles/` — estilos globales y variables CSS.
- `public/` — assets estáticos (favicon, logos, imágenes).
- `tests/` — pruebas end-to-end (Playwright).

### Estándares ATS y semántica
- HTML5 semántico: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`.
- Jerarquía de títulos: un solo `<h1>` por página (hero), `<h2>` en secciones, `<h3>` en subsecciones.
- Enlaces de navegación con `href` reales y texto descriptivo.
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
