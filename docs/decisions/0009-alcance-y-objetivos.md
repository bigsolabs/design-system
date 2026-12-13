# ADR-0009: Alcance y objetivos de Bigso Design System

- **Estado:** Aceptado
- **Fecha:** 2026-12-06
- **Responsable de la decisión:** responsable de producto y sistema de diseño de Bigso
- **Decisor:** usuario
- **Relacionados:** ADR-0001, ADR-0002, ADR-0003, ADR-0004, ADR-0007

## Contexto

Se aprobó crear el repositorio `bigso-design-system`. La fuente normativa de diseño será la ubicación `brand` y `mi-bigso-frontend` será el piloto. Falta fijar el alcance formal del repositorio y su relación con la biblioteca de componentes y con los componentes propios de cada producto.

## Decisión

El repositorio gobernará la evolución de los fundamentos visuales y sus entregables reutilizables: tokens y temas, integración Angular/Spartan, biblioteca de componentes compartidos, documentación, ejemplos y reglas de ownership y promoción. Los productos podrán mantener componentes propios; su promoción a compartidos seguirá el proceso definido en ADR-0002.

El usuario aceptó este alcance el 2026-12-06. El paquete y su identidad de distribución se resolverán en ADR-0004. El alcance no implica migrar otros consumidores ni publicar paquetes.

## Consecuencias

- El catálogo puede crecer por incrementos sin limitar el alcance final a los componentes del MVP.
- Cada integración debe mostrar cuándo conviene consumir un componente compartido y cuándo mantenerlo en el producto.
- ADR-0004 acepta `@bigso/ui` como nombre candidato para el consumo local del piloto. El registro y la publicación permanecen pendientes de los gates de ADR-0016.
