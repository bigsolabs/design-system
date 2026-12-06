# Inventario de fuentes iniciales

Los archivos siguientes se copiaron desde `/Users/cmontes/BIGSO/brand` al crear este repositorio. Según el ADR-0003, `brand` conserva la fuente normativa y estas son copias derivadas que deben sincronizarse desde allí.

| Archivo de referencia | Función | Observación inicial |
|---|---|---|
| `inputs/baseline/bigso-corporate-design-system.contract.yaml` | Copia derivada del contrato normativo | v2.3; actualizado desde `brand` el 2026-12-06 con el mapeo de espaciado y la referencia de `--duration-fast` a `motion.durations.fast` (ADR-0012). |
| `inputs/baseline/bigso-corporate-design-system.md` | Copia derivada de la especificación normativa | Documenta componentes, comportamiento esperado, mapeo de espaciado y `duration-fast: 75ms`. |
| `inputs/baseline/design-system-changelog.md` | Copia derivada del historial de cambios | v2.3 incluye aclaraciones de espaciado y duración rápida fechadas 2026-12-06. |
| `inputs/baseline/build-theme.mjs` | Copia derivada del generador existente | Sincronizado el 2026-12-06: ahora emite duraciones/easing desde YAML y admite `.light`, `.dark` explícito y fallback del sistema. El generador del repositorio `tools/build-tokens.mjs` añade referencias, detección de conflictos y salida para el piloto. |
| `inputs/baseline/bigso-agent-system-prompt.md` | Referencia derivada para agentes | Las reglas de este repositorio y los ADR aceptados prevalecen para el trabajo en Bigso Design System. |
| `inputs/baseline/bigso-design-skill.md` | Procedimiento de diseño | Debe distinguirse de una futura guía de implementación. |
| `inputs/baseline/logos/*.svg` | Activos de marca | Preservar los originales; confirmar uso y licencia antes de distribuir paquetes. |

## Hallazgos pendientes

- ADR-0003 establece `brand` como fuente normativa. El piloto se sincronizó desde allí; aún falta automatizar el flujo recurrente de sincronización/versionado.
- Los dos generadores se deben comparar y documentar como una sola ruta de mantenimiento; el piloto ya usa una copia compatible del generador nuevo y los tokens canónicos.
- El mínimo global de interacción de 44×44 px sigue vigente incluso cuando el tamaño visual del componente es menor.
- Según el contrato, los temas de productos hijos pueden sustituir paleta, radios, sombras y tokens de componentes. No deben recibir por obligación la identidad visual corporativa de Bigso.
