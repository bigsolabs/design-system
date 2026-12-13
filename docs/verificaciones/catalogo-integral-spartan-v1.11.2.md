# Evidencia — Catálogo integral Spartan `v1.11.2`

## Fuente

- Checkout del usuario: `/Users/cmontes/BIGSO/beta-lab/spartan` (solo lectura para esta integración).
- Versión integrada: etiqueta oficial `v1.11.2`, alineada con Spartan Brain `1.11.2` del baseline aprobado.
- Repositorio consumidor: `/Users/cmontes/BIGSO/@bigso/ui-angular`.
- Aplicación del runbook: `apps/p0-demo`, separada de la biblioteca y del piloto.

## Cobertura incorporada

- 65 componentes.
- 524 clases de demostración cargadas mediante módulos diferidos.
- 66 archivos de API generados por Spartan, además de snippets de instalación y de código.
- Las fichas enlazan a documentación y archivos fuente bajo la etiqueta `v1.11.2`.
- Prueba visual representativa: Accordion abrió su ficha y primera demo; se verificó su presentación en claro y oscuro.

## Adaptaciones registradas

- Componentes faltantes de Helm se copiaron desde el código fuente de `v1.11.2` y se exportaron por la API pública de Bigso UI. Las importaciones de demos apuntan a `@bigso/ui`.
- `lucideLoader2` se mapeó al export `lucideLoaderCircle` disponible en el baseline de `@ng-icons/lucide` 32.0.0; los ejemplos con nombres Lucide renombrados usan equivalentes disponibles en esa misma versión.
- Se completó la exportación Spartan Numbered Pagination en la carpeta ya existente, preservando los exports previos.
- Los ejemplos que requiere la fuente declaran sus dependencias y el lockfile se actualizó. No se usa `--legacy-peer-deps`.
- Se fija `@types/node` en `22.12.0` para satisfacer el peer opcional de Vite y `@types/luxon` en `3.4.2` para los ejemplos de fecha.
- El CSS Luma original se exporta como `@bigso/ui/spartan/luma.css`; la paleta semántica Bigso se asigna con el overlay público `@bigso/ui/spartan/luma-bigso.css`, conforme a ADR-0035. Ambos consumen tokens generados desde el contrato corporativo.
- El preset Spartan se conserva, pero su import de `tw-animate-css` apunta a una copia licenciada local con el espacio descendiente corregido en selectores LTR/RTL. Esto conserva su comportamiento y elimina las advertencias CSS del build.

## Verificación

- `npm ci --ignore-scripts --no-audit --no-fund` en `apps/p0-demo`: completado desde el lockfile.
- `npm run build` en la biblioteca Angular: exitoso.
- `npm run build` en `apps/p0-demo`, ejecutado con Node `22.22.3`: exitoso; Angular reportó 524 demos diferidas (16 visibles en el resumen y 508 adicionales). Después del ajuste CSS final, el build cerró sin advertencias de `Unexpected "*"`.
- Preview local: `http://127.0.0.1:43892/?demo=runbook`.
- El checkout de Spartan permaneció intacto.

## Límites conocidos

- No se afirma que se hayan inspeccionado manualmente las 524 demostraciones, todos sus estados, VoiceOver o axe en esta integración. El criterio de aceptación es importación, compilación, procedencia y verificación representativa.
- No se publicaron paquetes ni se migró `mi-bigso-frontend`.
