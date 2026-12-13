# ADR-0039 — Catálogo y alcance de Layouts

- **Estado:** Aceptado e implementado localmente.
- **Fecha:** 2026-12-12.
- **Responsable:** Carlos Montes.
- **Relacionados:** ADR-0002, ADR-0027, ADR-0028, ADR-0031, ADR-0032, ADR-0034, ADR-0036, ADR-0037 y ADR-0038; [catálogo de Layouts](../catalogo-layouts.md).

## Contexto

La fase de Blocks quedó cerrada localmente con 17 contratos. La hoja de ruta establece que el siguiente paso es definir los Layouts antes de implementarlos. Los acuerdos previos permiten que `@bigso/ui` distribuya composiciones mayores, mientras los productos retienen navegación, datos, permisos, servicios y reglas de negocio. ADR-0027 también contempla una plantilla administrativa completa, que debe distinguirse de las composiciones exportadas por la biblioteca.

## Decisión

Aprobar el catálogo mínimo de once Layouts —Application Shell, Dashboard, Collection / CRUD, Entity Detail, Master–Detail, Settings, Authentication, Wizard, Workspace, Documentation y Marketing— con contratos, variantes y exclusiones del [catálogo](../catalogo-layouts.md). Este corte implementa exactamente esos once tipos; no agrega variantes implícitas. Se exportan desde `@bigso/ui` y se documentan con ejemplos en su runbook, reutilizando APIs públicas existentes de Spartan, Bigso UI y Blocks. Las referencias externas orientan composición y UX; no son fuente de código ni identidad.

La plantilla administrativa de ADR-0027 sigue siendo un entregable separado: proyecto copiable que consume `@bigso/ui`. Este ADR no cambia ese modelo ni habilita la plantilla.

## Límites de la aprobación

La aprobación habilita únicamente los once contratos y ejemplos del catálogo. No autoriza ampliar los componentes Spartan catalogados, crear Blocks adicionales, añadir lógica de producto, migrar el piloto, publicar paquetes ni implementar la plantilla administrativa. Toda variante no listada requiere una decisión de alcance aparte.

## Criterios de cierre

Se consideran cerrados al cumplirse los seis criterios enumerados en `docs/catalogo-layouts.md`, incluida la verificación local de ambos temas, tamaños, teclado/foco, semántica y build, con evidencia en la hoja de ruta. Después del cierre se detiene el trabajo de esta fase.

## Registro de decisión

- **Aprobación:** Carlos Montes, 2026-12-12 (confirmación en conversación).
- **Implementación:** completados los once Layouts, exports, documentación y demos locales del runbook.
- **Evidencia:** [verificación local de Layouts](../verificaciones/layouts-local-2026-12-12.md).
- **Cierre:** los seis criterios del catálogo fueron verificados en el corte local. No habilita publicación, migración del piloto ni plantilla administrativa.
