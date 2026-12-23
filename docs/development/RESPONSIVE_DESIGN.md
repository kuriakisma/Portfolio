# Diseño Responsive — Estándares de Desarrollo

## Principio: una sola implementación, mobile-first

Una única implementación atiende smartphones, tabletas, laptops, monitores de escritorio y pantallas grandes y ultrawide. No se crean sitios de escritorio y móviles por separado. No se usa `navigator.userAgent` ni detección por nombre de dispositivo para decidir el layout.

## Breakpoints

Los breakpoints se determinan por requisitos de contenido, no por supuestos sobre modelos de dispositivo, y viven en `src/config/design.ts`:

- sm: 640px
- md: 768px
- lg: 1024px
- xl: 1280px

## Técnicas CSS

- CSS mobile-first: estilos base para pantallas estrechas y media queries `min-width` para ampliar en pantallas mayores.
- Consultas de contenedor (container queries) donde el diseño de un componente dependa del ancho de su contenedor y no del viewport.
- Tipografía y espaciado fluidos con `clamp()`, `rem` y unidades relativas.
- CSS Grid y Flexbox responsivos.
- Imágenes responsive con tamaños apropiados (`srcset`/`sizes` cuando aplique).
- `pointer`, `hover` y `prefers-reduced-motion` para adaptar las interacciones a las capacidades del dispositivo.
- Soporte a orientación retrato y paisaje.

## Controles táctiles

Targets táctiles con tamaño mínimo adecuado (WCAG 2.2 AA: objetivo mínimo de 24×24 CSS px; se recomienda 44×44 CSS px), espaciado suficiente entre controles y navegación táctil accesible.

## Validación visual

Verificar la renderización en los siguientes anchos de viewport, en retrato y paisaje cuando corresponda:

320px, 360px, 390px, 430px, 768px, 820px, 1024px, 1280px, 1440px, 1920px.

Buscar: desbordamiento horizontal, texto recortado, navegación rota, proporciones de imagen incorrectas, componentes solapados, interacciones táctiles inutilizables, espacio en blanco excesivo, tipografía inconsistente e inestabilidad de layout.

La verificación se hace con Playwright (`tests/e2e`, `npm run test:e2e`). Una compilación exitosa por sí sola no aprueba la calidad visual.

## Accesibilidad (objetivo: WCAG 2.2 AA)

HTML5 semántico (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), navegación por teclado, indicadores de foco visibles, contraste de color adecuado, textos alternativos significativos, targets táctiles adecuados, `prefers-reduced-motion`, compatibilidad con lectores de pantalla y redimensionamiento de texto hasta el 200 % sin pérdida de contenido ni funcionalidad.

No se declara conformidad con WCAG sin verificación correspondiente.

Fuentes: https://www.w3.org/TR/WCAG22/ y https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design

## Nota sobre la habilidad web-design-guidelines

La habilidad `web-design-guidelines` (https://github.com/vercel-labs/agent-skills, vercel-labs) está instalada en el perfil de Hermes (escáner de habilidades: veredicto SAFE), pero no se incorporó al repositorio bajo `.hermes/skills/` porque no se encontró una licencia explícita que permita incorporarla. Hasta que se aclare la licencia, la revisión de interfaz se rige por este documento y los estándares públicos de W3C y MDN citados arriba.
