# ADR-0011: Escala primitiva y escala semántica de espaciado

- **Estado:** Aceptado
- **Fecha:** 2026-12-06
- **Responsable de la decisión:** responsable de producto y sistema de diseño de Bigso
- **Decisor:** usuario delegó la elección al agente el 2026-12-06
- **Relacionados:** ADR-0003, ADR-0009, ADR-0010

## Contexto

El contrato y la especificación v2.3 contienen dos escalas: una numérica alineada con Tailwind (`space-1`–`space-24`) y otra semántica (`xxs`–`section`). No son el mismo conjunto: la numérica incluye pasos intermedios adicionales y la semántica asigna nombres por intención. La diferencia impedía saber si una escala reemplazaba a la otra.

## Decisión

Conservar ambas como capas complementarias:

- **Escala primitiva numérica:** `space-1`, `space-2`, `space-3`, `space-4`, `space-5`, `space-6`, `space-8`, `space-10`, `space-12`, `space-16`, `space-20` y `space-24`. Provee los pasos de bajo nivel compatibles con utilidades Tailwind/Spartan.
- **Escala semántica:** `xxs`, `xs`, `sm`, `md`, `lg`, `xl`, `xxl` y `section`. Expresa intención de diseño y referencia los primitivos equivalentes: `xxs→1`, `xs→2`, `sm→3`, `md→4`, `lg→6`, `xl→8`, `xxl→12`, `section→16`.
- Los pasos numéricos 5, 10, 20 y 24 siguen disponibles como primitivos sin alias semántico.

Los valores, nombres ya publicados en la especificación y usos existentes se conservan. La equivalencia de la tabla en píxeles usa una raíz de `16px`; las dos escalas en `rem` escalan juntas si una aplicación cambia ese tamaño raíz. El contrato YAML declarará las dos capas y sus referencias; la especificación y las propiedades CSS ilustrativas reflejarán la misma relación. Los generadores deberán producir las dos capas sin mantener valores duplicados.

## Consecuencias

- Las aplicaciones pueden elegir tokens semánticos para expresar intención o tokens numéricos al trabajar directamente con utilidades Tailwind.
- Cada token semántico debe derivarse del primitivo mapeado; no se permite que sus valores diverjan.
- Esta decisión no cambia los valores de espaciado ni autoriza una migración de consumidores.

## Revisar esta decisión cuando

- La escala primitiva o los nombres semánticos cambien en una nueva versión del contrato.
