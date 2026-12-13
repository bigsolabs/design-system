# Objetivo — Catálogo integral de componentes Spartan en Bigso UI

**Aprobado por Carlos Montes el 2026-12-12.** ADR-0034. Este objetivo implementa el catálogo de componentes antes de Blocks y Layouts, sin reabrir el P0 ya cerrado.

## Resultado

Incorporar en el runbook de `@bigso/ui` la base oficial de componentes Spartan con su documentación de API, ejemplos, código de uso y fuentes, aplicando Luma y Foundations Bigso. La referencia debe permitir explorar cada componente en una ficha funcional, comprender el contrato real y probar sus demostraciones sin importar código privado del checkout Spartan.

## Alcance cerrado

- Los 65 componentes del catálogo oficial Spartan en `v1.11.2`.
- Las 524 clases de demostración provenientes de los archivos oficiales `.preview.ts` y `.example.ts`, cargadas de forma diferida.
- Metadatos Brain/Helm, inputs, outputs, modelos, snippets de instalación y código de uso generados desde esa misma versión.
- Búsqueda, agrupación, navegación por ficha, enlaces oficiales, procedencia y selector claro/oscuro del runbook.
- Exportación pública en `@bigso/ui` de las piezas que faltaban y estilos Luma consumibles desde el paquete.
- Adaptaciones mínimas necesarias para las versiones aprobadas; registrar sus razones y conservar el comportamiento upstream.

## Criterios de cierre

1. Las 65 fichas son navegables y cada una enlaza documentación y fuentes oficiales.
2. Las 524 demostraciones y sus snippets corresponden a la etiqueta `v1.11.2`; los módulos compilan y se cargan de forma diferida.
3. Las fichas muestran APIs disponibles de Brain y Helm o explican cuando Spartan no publica una API individual.
4. `npm ci` desde el lockfile y el build de producción de la biblioteca y del runbook terminan correctamente con el baseline local aprobado.
5. Una ficha representativa se verifica en claro y oscuro. Esto valida la integración visual general; no afirma aceptación manual de todos los estados individuales.
6. El inventario y esta hoja de ruta registran adaptaciones, advertencias y límites.

## Exclusiones y parada

No incluye Blocks, Layouts, CRUD, nuevas composiciones, migración del piloto, publicación, Storybook ni modificación del checkout Spartan. No se exige inspeccionar manualmente las 524 demos una por una en esta entrega. Se cierra al acreditar los seis criterios anteriores; las revisiones detalladas de estado/interacción pasan a una tarea delimitada, con ejemplos priorizados, no a una exploración indefinida.
