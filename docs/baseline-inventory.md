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

- ADR-0003 establece `brand` como fuente normativa. `npm run sync:design-system` automatiza localmente la sincronización de copias y la generación/verificación de tokens. La actualización sigue siendo iniciada por una persona; no hay watcher ni CI que la ejecute al cambiar `brand`. La procedencia de cada actualización debe quedar en el commit y changelog; las versiones del paquete siguen ADR-0016.
- **Comparación de generadores completada:** `inputs/baseline/build-theme.mjs` conserva la generación de `brand/theme.css`; `tools/build-tokens.mjs` genera el CSS de tokens para el sistema y los consumidores. Son salidas con usos distintos: el generador del sistema incorpora `glass` y `css_custom_properties`, que no emite `build-theme.mjs`. El generador del piloto coincide con `tools/build-tokens.mjs` salvo las rutas de contrato y salida. Método, SHA-256 y límites están en la [evidencia de comparación](verificaciones/generadores-tokens.md).
- El mínimo global de interacción de 44×44 px sigue vigente incluso cuando el tamaño visual del componente es menor.
- Según el contrato, los temas de productos hijos pueden sustituir paleta, radios, sombras y tokens de componentes. No deben recibir por obligación la identidad visual corporativa de Bigso.
