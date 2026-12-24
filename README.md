# Portfolio ATS

Portfolio profesional desarrollado con [Astro](https://astro.build) y TypeScript estricto, optimizado para sistemas de seguimiento de candidatos (ATS) y reclutamiento basado en IA.

## Características
- Diseño minimalista editorial con fondo blanco (`#ffffff`), acento azul (`#2563eb`) y footer oscuro de alto contraste (`#111827`).
- Todo el contenido profesional en texto real y HTML5 semántico (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<address>`, `<footer>`).
- Metadatos estructurados JSON-LD (`@type: "Person"`) generados desde `src/data/portfolio.ts`.
- Logo SVG estático de cubo de Rubik resuelto (rojo `#c9272c`, blanco `#f4f1e8`, azul `#2459b5`) alineado con el cubo 3D animado de `src/components/RubiksCube.astro` (carga diferida de Three.js, respeto a `prefers-reduced-motion` y fallback SVG si WebGL no está disponible).
- Contacto directo por correo y redes profesionales, sin formulario placeholder.
- Diseño responsive mobile-first con `container queries` en proyectos y estilos `@media print` para exportación ATS a PDF.

## Tecnologías
- Astro 5 (sitio estático)
- TypeScript (tipado estricto + `src/three.d.ts`)
- Three.js (cubo Rubik 3D en el hero)
- Vitest (pruebas unitarias y sincronización de tokens de diseño)
- Playwright (pruebas end-to-end en 10 viewports de `320px` a `1920px`)

## Scripts disponibles
- `npm run dev` — servidor de desarrollo
- `npm run build` — compilación de producción
- `npm run preview` — vista previa de producción
- `npm run test` — pruebas unitarias con Vitest
- `npm run test:e2e` — pruebas end-to-end con Playwright
- `npm run tsc` — comprobación de tipos TypeScript

## Estructura
- `src/pages/` — páginas del sitio (`index.astro`)
- `src/layouts/` — diseño base (`Layout.astro`)
- `src/components/` — componentes aislados (`RubiksCube.astro`)
- `src/data/` — datos tipados (`portfolio.ts`) y pruebas (`portfolio.test.ts`)
- `src/config/` — tokens de diseño (`design.ts`)
- `src/styles/` — estilos globales (`globals.css`)
- `src/three.d.ts` — declaraciones mínimas de tipos para Three.js
- `public/` — archivos estáticos (`logo.svg`)
- `docs/` — dirección de diseño y estándares responsive
- `tests/` — pruebas end-to-end (Playwright)

Consulta `AGENTS.md` para los principios de ingeniería y estándares ATS que rigen este proyecto.
