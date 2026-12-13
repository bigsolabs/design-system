# ADR-0029 — Iconografía Lucide en las recetas de Spartan

- **Estado** Aceptado por delegación de Carlos Montes
- **Fecha** 2026-12-10
- **Relacionados** ADR-0003, ADR-0014 y ADR-0028

Las recetas oficiales de [Sidebar](https://spartan.ng/components/sidebar) y [Select](https://www.spartan.ng/components/select) usan Ng Icons con Lucide. El contrato corporativo establecía Heroicons. Adoptar Lucide permite incorporar las recetas con sus iconos originales y mantener un repertorio común para la UI Angular.

El contrato de `brand` registra Lucide SVG y la correspondencia de 17 acciones. Los activos de marca conservan su tratamiento de identidad. Los iconos decorativos heredan el color y se ocultan a tecnologías de asistencia. Los botones de solo icono requieren nombre accesible y un área de 44×44 px. La selección se comunica con el estado del componente y su semántica accesible.

Se comprobó que las 17 exportaciones están en `@ng-icons/lucide@29.10.0`, candidata para acompañar la versión ya instalada de `@ng-icons/core`. La migración de consumidores, la comprobación del contenido y la compilación del paquete acreditarán el cambio técnico en la matriz del piloto.
