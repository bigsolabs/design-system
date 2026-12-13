# ADR-0038 — Segunda tanda de Blocks

- **Estado:** Aceptado, implementado y verificado localmente; candidato sin publicar.
- **Fecha:** 2026-12-12.
- **Contexto:** ADR-0037 cerró los 12 Blocks iniciales. Al revisar el runbook surgió la necesidad de ampliar composiciones administrativas que reutilicen controles visibles de Spartan. Este ADR propone un catálogo acotado; no autoriza su implementación.

## Decisión propuesta

Aprobar una segunda tanda de cinco Blocks, construidos principalmente mediante componentes públicos de Spartan y Bigso UI. Bigso aporta composición, identidad Luma/Bigso y un contrato de presentación; el producto anfitrión conserva datos, reglas, permisos, navegación y efectos. Si una API pública no cubre una necesidad, se registra la brecha y se propone una decisión antes de crear un control propio.

| ID | Block propuesto | Componentes públicos a priorizar | Contrato y límites | Brecha / adaptación |
|---|---|---|---|---|
| BL-13 | Selector de personas | Spartan Combobox, Avatar y Badge | Selección controlada de una o varias personas desde opciones provistas por el host; emite IDs seleccionados. Sin búsqueda remota, permisos ni directorio. | Componer avatar, nombre y estado en las opciones seleccionables. Verificar accesibilidad del contenido personalizado de Combobox antes de cerrar el contrato. |
| BL-14 | Lista de adjuntos | Spartan Attachment, Progress y Button | Presentación de archivos con nombre, tamaño/estado, progreso y acciones proyectadas. El host provee archivos y controla agregar, cancelar, reintentar y eliminar. | Attachment expone estados visuales, no transporte ni ciclo de subida; esos comportamientos quedan en el host. El selector de archivos se usa solo si hay API pública adecuada; si no, documentar explícitamente el input nativo encapsulado. |
| BL-15 | Filtro de período | Spartan `HlmDateRangePicker`, CalendarRange, Popover y Button | Rango controlado con fecha inicial/final, límites y número de meses configurable; el host consulta y aplica los resultados. | La inspección del entry point público encontró `HlmDateRangePicker` ya exportado, con disparador/popover y `dateChange`; se usa como API principal. No se añaden presets hasta definirlos expresamente. |
| BL-16 | Formulario por pasos | Spartan Progress, Bigso FormSection y Button | El host controla paso actual, validación, avance, retroceso y envío; el Block presenta progreso y contenido. | Spartan Questionnaire sí está exportado, pero su contrato es de cuestionario/opciones, no un Stepper general de formulario; no asumir que sustituye el patrón. No simular Tabs como stepper obligatoriamente: cerrar navegación/semántica antes de implementar. Sin motor de workflow ni validación de negocio. |
| BL-17 | Conversación y compositor | Spartan Card, Message, MessageScroller, Bubble, Avatar, Textarea, Attachment y Button | Presentación de mensajes, autor/fecha provistos y área de composición controlada; emite texto y archivos seleccionados. | Card define superficie y marco Luma; no se agrega un segundo marco al scroller. Transporte, realtime, almacenamiento, moderación, entrega y subida pertenecen al host. El input nativo de adjuntos queda encapsulado y documentado porque no existe selector público de archivos en Spartan. |

## Reglas de composición propuestas

1. Usar el componente público de Spartan/Bigso para cada control que cubra el contrato. No reemplazarlo por un control HTML sin estilo por comodidad.
2. No crear otro dropdown, calendario, progreso, avatar, mensaje o textarea propio si el componente Spartan público es adecuado.
3. Las excepciones nativas deben quedar encapsuladas y justificadas con la limitación observada en la API real.
4. Los Blocks presentan y emiten intenciones. El host conserva dominio, datos, red, permisos y ciclo de vida.
5. Cada ficha y demo debe señalar los componentes Spartan usados, estados cubiertos, límites y cualquier excepción.

## Alternativas consideradas

- **Mantener solo los 12 Blocks:** preserva alcance mínimo, pero deja sin composiciones reutilizables los casos administrativos solicitados. Se propone una fase explícita en lugar de ampliar los contratos iniciales retrospectivamente.
- **Construir componentes de negocio completos:** descartado para esta tanda porque acoplaría la biblioteca a directorios, carga de archivos, chat o workflows de un producto.
- **Usar componentes nativos directamente en cada demo:** descartado como criterio por defecto porque genera diferencias visuales y evita reutilizar Spartan.

## Alcance y cierre propuestos

Solo si se acepta este ADR, implementar los cinco Blocks BL-13–BL-17 dentro de `@bigso/ui`, documentarlos y añadir una demo por Block al runbook de la propia biblioteca. Para cada Block, cerrar API, estados, responsive, temas claro/oscuro, teclado/foco y uso de componentes Spartan antes de declararlo terminado. Instalar/build de biblioteca y demo desde lockfile. No añadir más Blocks, no implementar Layouts, no publicar el paquete ni migrar el piloto.

**Aceptación:** Carlos Montes aprobó el catálogo y su implementación con la instrucción «bueno sigue con la implementación de la segunda tanda» (2026-12-12). La implementación local se limita a estos cinco Blocks; no publica el paquete ni migra el piloto.

La auditoría local de APIs y el smoke de BL-04 quedan registrados en [verificación ADR-0038](../verificaciones/adr0038-auditoria-apis-2026-12-12.md). Se revisó la copia Spartan `v1.11.2` instalada en el entorno y exportada por el entry point público de Bigso UI.
