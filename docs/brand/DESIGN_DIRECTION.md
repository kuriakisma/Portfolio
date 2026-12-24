# Dirección de Diseño — Portfolio

## Propósito y audiencia

El portfolio es una herramienta de presentación profesional dirigida a reclutadores, equipos de contratación y sistemas de selección automatizados (ATS y filtrado con IA). Su trabajo principal es comunicar, de forma rápida y verificable, quién es el profesional, qué tecnologías domina y qué ha construido, sin ambigüedades ni relleno decorativo.

## Tono y personalidad

Minimalista, profesional y claro. Fondo blanco o bright, un solo color de acento, espacio en blanco generoso y tipografía sans-serif legible. El diseño debe ser deliberado, no seguir plantillas de moda ni composiciones genéricas de landing de SaaS.

## Elemento distintivo

Un único motivo gráfico intencional: el cubo de Rubik (cubo isométrico SVG estático resuelto en rojo `#c9272c`, blanco `#f4f1e8` y azul `#2459b5` como logo y favicon, y cubo 3D animado junto a la foto del hero), usado como firma visual discreta y con propósito funcional, nunca como adorno que compita con el contenido ni como elemento decorativo gratuito.

## Tipografía

Una sola familia tipográfica (Inter) con pila de fallback del sistema; la escala tipográfica se define en `src/config/design.ts` y se sincroniza con las variables CSS de `src/styles/globals.css`. Longitud de línea inferior a 80 caracteres en párrafos de texto. Jerarquía de títulos: un solo `<h1>` por página, `<h2>` en secciones y `<h3>` en subsecciones.

## Colores

Fondo `#ffffff`, texto primario `#111827`, secundario `#4b5563`, muted accesible `#596575`, un único acento `#2563eb`, y footer oscuro `#111827` (texto `#f9fafb` y `#d1d5db`, borde superior `#2563eb`) como cierre visual marcado. Contraste conforme a WCAG 2.2 AA. No se usan colores aleatorios ni combinaciones inventadas por componente.

## Espaciado y layout

Tokens únicos en `src/config/design.ts` (espaciado, radios, sombras, breakpoints y contenedor) reflejados en variables CSS de `src/styles/globals.css`. Un solo contenedor con ancho máximo determinado por el contenido. CSS Grid y Flexbox responsivos; consultas de contenedor (container queries) donde el diseño de un componente dependa de su ancho contenedor.

## Qué no se genera (anti-patrones de diseño IA genérica)

- Degradados púrpura y manchas decorativas (blobs).
- Tarjetas con bordes redondos repetitivas y sombras pesadas.
- Secciones de héroe sobredimensionadas.
- Animaciones innecesarias.
- Combinaciones de color al azar.
- Composiciones genéricas de landing page de SaaS.
- Elementos decorativos sin un propósito funcional.

## Requisitos de contenido

Todo el contenido profesional se entrega como texto real en el HTML: habilidades, herramientas, frameworks, metodologías, certificaciones, proyectos y resultados con nombres explícitos y estándares de la industria. Nada exclusivamente dentro de imágenes, SVG, iconos o canvas, para garantizar la lectura por ATS y sistemas de IA.

## Referencias obligatorias antes de diseñar

1. `AGENTS.md` (secciones de diseño, sistema de diseño y optimización ATS).
2. `src/config/design.ts` (tokens de diseño únicos).
3. `src/styles/globals.css` (variables CSS derivadas de `design.ts`).
4. `docs/brand/DESIGN_DIRECTION.md` (este documento).
5. `docs/development/RESPONSIVE_DESIGN.md` (breakpoints, técnicas CSS y validación).

Las decisiones de diseño deben justificarse por el contenido del portfolio, su personalidad y sus objetivos profesionales, no por tendencias visuales.
