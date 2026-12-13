# Auditoría de APIs y resultado — ADR-0038

**Fecha:** 2026-12-12. **Referencia:** checkout Spartan `v1.11.2` integrado en `@bigso/ui`. Se inspeccionaron sus wrappers Helm y exports de `projects/ui-angular/src/public-api.ts` y `projects/ui-angular/src/lib/spartan/`.

| Candidato | Evidencia de API existente | Resultado para el contrato |
|---|---|---|
| BL-13 Personas | `HlmCombobox` y `HlmComboboxMultiple` exponen `value` / `valueChange`; Avatar y Badge están exportados. | Implementado como selector único/múltiple controlado. Directorio, búsqueda remota y permisos quedan al host; label visible asociado al input real. |
| BL-14 Adjuntos | `HlmAttachment` acepta `idle`, `uploading`, `processing`, `error`, `done`; piezas de contenido/acciones y `HlmProgress`. No hay selector de archivo exportado. | Implementado para presentación, progreso y acciones emitidas. Input nativo encapsulado detrás de `HlmInput`; sin transporte de archivo. |
| BL-15 Período | Además de CalendarRange, el entry point público exporta `HlmDateRangePicker`, con trigger/popover, `dateChange`, límites y número de meses. | Implementado con `HlmDateRangePicker`; se corrigió el audit inicial que no había señalado la exportación pública de la API compuesta. Fechas localizadas a `es-CO`; sin presets ni consulta. |
| BL-16 Pasos | `HlmProgress` expone progreso; no hay Stepper genérico. | Implementado como presentación de pasos y progreso. El host controla contenido/validación/navegación; el foco se mueve al encabezado del nuevo paso. |
| BL-17 Conversación | `HlmMessage`, `HlmMessageScroller`, `HlmBubble`, Avatar y Textarea son exports públicos. | Implementado como conversación/compositor presentacional. Enter envía salvo Shift+Enter o composición IME; adjuntos se emiten sin subirlos. |

## Smoke de la corrección BL-04

- Se reemplazó el `<select>` nativo del Block por `HlmSelectImports`, `hlm-select`, trigger, portal, group e items públicos de Spartan.
- Se conserva `BigsoFilterModel`, `modelChange`, filtros inmediatos, búsqueda explícita y resumen de filtros activos. El sentinel `__bigso_all_filters__` mapea “Todos” al valor vacío del contrato.
- Build de `@bigso/ui` exitoso con Node `22.22.3` y Angular `22.3.0`.
- Instalación estricta de la demo: `npm ci --ignore-scripts`; auditoría reportó cero vulnerabilidades. Build de producción completado.
- La primera revisión encontró que el consumidor seguía mostrando el `<select>` anterior: el lockfile conservaba su integridad anterior (`o20a...`) aunque se había generado un nuevo tarball. Se actualizó el SRI de `@bigso/ui` al artefacto actual (`rs9a...`), se repitieron `npm ci --ignore-scripts` y `npm run build`, y se reinició el runbook.
- Verificación final en `http://127.0.0.1:47005/?demo=blocks`: DOM del Block con cero `<select>` nativos y un `<hlm-select>`; el trigger muestra “Todos”. Al abrir, el menú usa `hlm-select-content` y cuatro `hlm-select-item` de Spartan; no usa el popup del sistema. Al seleccionar “Activo”, cambia el valor, actualiza resultados y muestra “Estado: Activo”. Esto verifica implementación e interacción básica; la revisión visual humana sigue abierta.

## Verificación final de la segunda tanda

- Carlos Montes aceptó ADR-0038 el 2026-12-12; los cinco Blocks están implementados y documentados en el runbook local.
- Instalación estricta con Node `22.22.3`: 329 paquetes añadidos, cero vulnerabilidades. Build de producción de la demo completado.
- En `http://127.0.0.1:47006/?demo=blocks`: aparecen los 17 Blocks. Se verificaron claro en 375×812 y oscuro en escritorio; el ancho de documento móvil y `scrollWidth` coinciden (375 px). Inputs de persona con labels asociados, progreso/estados, mensaje visible y botón de adjuntar.
- Avance de BL-16 tras pulsar “Siguiente” cambia el heading y le mueve el foco. No se ejecutó axe ni se realizó revisión con VoiceOver en esta tanda.
- **Ajuste posterior de BL-17:** tras detectar que el bloque no presentaba fondo y su borde se veía irregular, se aplicó la superficie pública `HlmCard` de Luma (`bg-card`, radio computado de 26 px) al bloque completo y se retiró el borde/radio adicional del scroller. En claro a 375×812 se ve Card blanca con un solo contorno redondeado; en oscuro la Card computa `rgb(2, 6, 23)`; el scroller conserva su área de scroll sin segundo marco. El documento mantiene `scrollWidth` igual al ancho de viewport.

**Límite:** candidato local y runbook independiente; sin publicación ni migración del piloto.
