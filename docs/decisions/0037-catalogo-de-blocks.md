# ADR-0037 — Catálogo de Blocks para Bigso UI

- Estado: **Aceptado por Carlos Montes el 2026-12-12.**
- Fecha: 2026-12-12.
- Responsable: Carlos Montes.
- Relacionados: ADR-0002, ADR-0027, ADR-0028, ADR-0031, ADR-0032, ADR-0034 y ADR-0036.

## Contexto

Terminó el catálogo de componentes Spartan en el runbook. La ruta acordada continúa con Blocks y luego Layouts. El catálogo inicial del P0 era una descomposición para probar el CRUD; mezclaba shell, contenido de estado y bloques de negocio, así que no se debe convertir automáticamente en el backlog de esta fase.

Las fuentes acordadas tienen roles distintos: Bigso `brand` es normativa; Spartan aporta implementación Brain/Helm; PatternFly aporta estructura; Carbon, pautas UX; TailAdmin, composición administrativa; shadcn/ui, composición modular; Preline, variaciones complementarias.

## Decisión

Implementar el inventario exacto de 12 Blocks de [docs/catalogo-blocks.md](../catalogo-blocks.md), con contratos compartidos exportados por `@bigso/ui` y ejemplos en su runbook. Las referencias solo orientan jerarquía, patrones y composición; los contratos y estilos siguen Spartan Luma más las definiciones Bigso vigentes.

El producto host conserva datos, servicios, navegación, permisos, reglas de negocio y persistencia. Los Blocks consumen componentes desde las APIs públicas de `@bigso/ui`; los ejemplos usan datos ficticios. No se copian implementaciones externas ni se crean Foundations nuevos.

Los elementos de shell pertenecen a Layouts. Vacío, carga y error son estados de Blocks, no entradas adicionales. La fase tiene seis criterios de cierre, después de los cuales se detiene y se define Layouts por separado.

## Límites de la aprobación

La aprobación habilita implementar únicamente los 12 contratos y demos de este catálogo. No autoriza ampliar el alcance, publicar paquetes, migrar el piloto, incluir backend/SSO ni comenzar Layouts.

## Registro de aprobación

- **Aprobado:** Carlos Montes, 2026-12-12; autoriza la implementación completa de los 12 Blocks y sus demos en el runbook.

## Registro de implementación y cierre

- **Cerrado localmente:** 2026-12-12. Doce contratos exportados y doce ejemplos en `@bigso/ui`/runbook; BL-01, BL-04 y BL-05 conservan los contratos P0 mediante extensión opcional o composición.
- La biblioteca compiló con Node 22.22.3; el runbook pasó `npm ci` y build de producción con el mismo runtime. El lockfile registra el SHA512 del tarball local candidato.
- Revisión de claro/oscuro y anchos de 375 × 812 y 1440 × 900; teclado/foco, semántica, IDs y estados interactivos comprobados. Lighthouse 13.6.0/axe-core 4.14.0 dio 100/100 en accesibilidad móvil y escritorio. Detalle en [evidencia de Blocks](../verificaciones/blocks-local-2026-12-12.md).
- El cierre no autoriza publicar paquetes, migrar el piloto ni implementar Layouts. La fase siguiente debe fijar catálogo/contratos de Layouts y su decisión antes de abrir implementación.
