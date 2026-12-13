# ADR-0035 — Tema Luma Bigso basado en tokens

- Estado: Sustituido para la distribución del tema por ADR-0036.
- Aprobación histórica: Carlos Montes, 2026-12-12.
- Responsable: Carlos Montes.
- Relacionados: ADR-0003, ADR-0013, ADR-0021, ADR-0029, ADR-0032 y ADR-0034.

## Contexto

El runbook ya importa el CSS oficial de Spartan Luma, pero resolvía la paleta mediante un archivo local. Ese alias tenía colores que no representaban todos los roles semánticos de Luma y apuntaba a tokens de sidebar que aún no llegaban al artefacto local de `@bigso/tokens`. También asignaba el espaciado corporativo a la escala de utilidades de Tailwind y confundía el radio base requerido por Spartan con una excepción de Bigso.

## Decisión

La decisión inicial fue crear **Luma Bigso** como overlay en `@bigso/ui`. ADR-0036 reemplaza esa forma de distribución por un tema independiente generado por `@bigso/tokens`.

La hoja oficial de Luma de Spartan `v1.11.2` permanece sin cambios. Los mapeos semánticos y sus detalles históricos se conservan como antecedente; el contrato canónico y ADR-0036 rigen la implementación actual.

La escala geométrica y la presentación de Luma permanecen a cargo de Spartan/Tailwind. `--radius: 0.625rem` se conserva porque es el valor base documentado por Spartan para sus temas (`skills/spartan/customization.md` y `apps/app/src/styles.css` en el checkout `v1.11.2`); las recetas Luma derivan de él sus radios. El preset sigue usando la escala de espacio predeterminada de Spartan/Tailwind: no se reemplaza con `--space-1` de Bigso. Bordes y sombras también permanecen en Luma.

La paleta de sidebar conserva el fondo oscuro y sus foregrounds corporativos en los dos temas, conforme a ADR-0021 y a la excepción EX01 de ADR-0032. Los tokens del checkout local se regeneran desde el contrato para incluir los roles `sidebar-*` que ya estaban definidos allí; no se duplican colores en la biblioteca.

## Mapeo semántico

| Rol de Luma/Spartan | Fuente de token Bigso |
|---|---|
| Fondo y superficies | `color-surface-canvas`, `color-surface`, `color-ink` |
| Primario y foco | `color-brand`, `color-brand-action-foreground` |
| Secundario y muted | `color-badge-default-surface`, `color-badge-default-text`, `color-body-muted` |
| Acento | `color-brand-surface`, `color-brand` |
| Destructivo | `color-feedback-error`, `color-ink` |
| Input y borde | `color-badge-default-surface`, `color-border` |
| Sidebar | `color-sidebar-*` |
| Gráficos | `color-brand`, `color-feedback-success`, `color-feedback-warning`, `color-feedback-error`, `color-body-muted` |
| Tipografía de utilidades | `font-sans` |

La hoja se apoya en los valores claros, oscuros y de preferencia de sistema emitidos por `@bigso/tokens`. La aplicación consumidora decide si ofrece el cambio de tema y conserva la precedencia explícita `.dark`/`.light` ya definida por el contrato.

## Consecuencias y límites históricos — antes de ADR-0036

- La propuesta inicial distribuía la receta base de Luma sin modificar su CSS, más un overlay corporativo.
- El consumidor carga `@bigso/tokens`; la homologación solo funciona si están cargados sus tokens generados.
- El artefacto local de tokens se reconstruye desde el YAML canónico, incluido el grupo de sidebar que el tarball anterior omitía.
- El ejemplo del catálogo de Spartan y el build de producción son evidencia de integración en el baseline actual; no son una publicación npm ni una migración de `mi-bigso-frontend`.
- Este ADR no aprueba cambiar la escala de espacio, radios fuera del valor base de Spartan, sombras, composición, iconos ni comportamiento de componentes.

## Criterio de cierre histórico

El paquete exportó ambas hojas durante la prueba inicial. La integración actual sigue ADR-0036.
