# ADR-0012: Fuente de la duración rápida

- **Estado:** Aceptado
- **Fecha:** 2026-12-06
- **Responsable de la decisión:** responsable de producto y sistema de diseño de Bigso
- **Decisor:** usuario
- **Relacionados:** ADR-0003, ADR-0010

## Contexto

El contrato v2.3 definía `motion.durations.fast` como `75ms`, pero el bloque `css_custom_properties` fijaba `--duration-fast` en `150ms`. Ambos valores estaban en la fuente normativa y producían resultados incompatibles según la ruta de generación.

## Decisión

`motion.durations.fast` es la fuente del token y su valor es `75ms`. El alias CSS `--duration-fast` debe derivarse de `{motion.durations.fast}`; no debe conservar una segunda cifra editable. El usuario aceptó esta resolución el 2026-12-06.

## Consecuencias

- La especificación Markdown y el ejemplo CSS reflejan `75ms`.
- El contrato YAML expresa el alias mediante una referencia al token estructurado.
- Las copias derivadas se sincronizan desde `brand` y los generadores deben resolver la referencia.

## Revisar esta decisión cuando

- Cambie el valor canónico de `motion.durations.fast` o el contrato cambie de estructura.
