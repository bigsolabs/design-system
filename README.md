# Bigso Design System

Repositorio para materializar los fundamentos de diseño de Bigso y habilitar su uso en productos. Según ADR-0004, `@bigso/ui` es el nombre candidato aceptado para la prueba local de la biblioteca Angular; sigue pendiente verificarlo antes de publicar y el ADR no autoriza una publicación.

## Estado

El repositorio está en definición y prueba de arquitectura. Un ADR **Propuesto** no autoriza una implementación dependiente de esa decisión. Las decisiones aceptadas sí habilitan su implementación, dentro de los límites registrados.

## Alcance inicial

- Convertir los fundamentos de diseño existentes en artefactos consumibles.
- Evaluar componentes compartidos y componentes propios de cada producto.
- Probar la distribución antes de publicar paquetes.
- Separar los fundamentos corporativos de los temas visuales de productos hijos.

## Fuentes de partida

La fuente normativa vigente es `brand`, según el ADR-0003. Los archivos de [`inputs/baseline`](inputs/baseline/) son copias derivadas; se actualizan con [`npm run sync:baseline`](docs/sincronizacion-de-fuentes.md) y no redefinen la fuente.

## Forma de trabajo

1. Registrar las decisiones arquitectónicas en ADRs.
2. Indicar estado, responsable, fecha y evidencia.
3. Implementar solo decisiones aceptadas.
4. Investigar y documentar la evidencia pendiente para las decisiones propuestas.
5. Mantener sincronizados los ADRs, el código y la hoja de ruta.

Consulta [`docs/roadmap.md`](docs/roadmap.md), la [guía de propiedad de componentes](docs/component-ownership.md) y la [`plantilla de ADR`](docs/decisions/0000-template.md).
