# ADR-0015: Mantenimiento, contribución y procedencia de componentes

- **Estado:** Aceptado
- **Fecha:** 2026-12-06
- **Responsable de la decisión:** responsable de producto y sistema de diseño de Bigso
- **Decisor:** usuario
- **Relacionados:** ADR-0002, ADR-0006, ADR-0010

## Contexto

ADR-0002 permite que cada producto conserve componentes propios y establece criterios para promover componentes compartidos. La guía actual pide asignar una persona responsable, pero no define quién responde por el sistema de diseño ni dónde registrar de forma consistente el origen de código copiado. Tampoco existe un canal acordado para avisar a los productos sobre correcciones importantes del código fuente compartido.

## Decisión

- Definir el rol de **Responsable del sistema de diseño**, con autoridad para coordinar catálogo, documentación y revisiones; la persona ocupante se registra en el roster mediante asignación ejecutiva.
- Cada componente compartido nuevo debe tener un mantenedor identificado antes de aceptarse o promoverse. El componente existente del piloto requiere mantenedor asignado antes de un release o de ofrecerse como estable.
- La promoción requiere necesidad demostrada en más de un producto, contrato de comportamiento, revisión de accesibilidad, evidencia de consumidor y responsable de mantenimiento.
- Cada producto conserva la propiedad de sus componentes propios y de cualquier copia que adapte.
- Para el código copiado, registrar en el producto consumidor el origen, versión o revisión, fecha de copia, responsable local y divergencias. Mantener un registro central consultable de correcciones de seguridad y accesibilidad a cargo del Responsable del sistema de diseño; por ahora, los productos lo consultan manualmente.
- El registro será manual en el MVP; no se incorpora CLI ni catálogo de recetas.

## Alternativas

1. **Responsable único del sistema y mantenedores por componente.** Recomendado: deja una rendición de cuentas clara y permite distribuir el mantenimiento.
2. **Revisión central sin responsable identificable.** Evita asignar capacidad nominal, pero deja difusa la respuesta ante defectos o avisos urgentes.
3. **Automatizar ahora procedencia y sincronización.** Aumenta consistencia, pero añade herramientas antes de conocer el volumen de componentes copiados.

El usuario aceptó el modelo de responsable del sistema más mantenedores por componente el 2026-12-06. **Asignación ejecutiva (2026-12-06):** Carlos Montes ocupa provisionalmente el rol de Responsable del sistema de diseño y mantiene el primer componente compartido, `BigsoProfileMenuComponent`. El 2026-12-07 la asignación provisional se amplió a `BigsoSidebarComponent`, `BigsoSiteHeaderComponent`, `BigsoButtonComponent`, `BigsoTextFieldComponent`, `BigsoSelectComponent` y `BigsoCheckboxComponent`, según ADR-0020; el mismo día se asignaron `BigsoPanelComponent`, `BigsoCardComponent`, `BigsoEmptyStateComponent`, `BigsoStatusComponent`, `BigsoNoticeComponent`, `BigsoLinkComponent` y `BigsoProductLinkComponent` como componentes Piloto. La asignación puede revisarse después; ningún componente se promueve automáticamente.

## Aprobación ejecutiva

- **Modelo aceptado:** rol central responsable del sistema y persona mantenedora identificada por cada componente compartido.
- **Asignación provisional:** Carlos Montes asume la responsabilidad central y el mantenimiento de cada componente actual hasta nueva decisión ejecutiva; el catálogo registra sus estados.

## Consecuencias si se acepta

- No se promueve un componente sin mantenedor y evidencia de uso compartido.
- La propiedad local sigue permitiendo crear componentes sin esperar a Bigso UI.
- La actualización de código copiado no será automática; el producto consumidor decide cuándo aplicarla.
- El registro central existe en `docs/avisos-de-componentes-copiados.md`. Notificaciones proactivas y frecuencia de revisión quedan pendientes de una decisión operativa posterior.

