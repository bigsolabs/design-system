# Contratos públicos de Blocks

Cada componente se exporta desde `@bigso/ui` por `projects/ui-angular/src/public-api.ts`. Los contratos mantienen el carácter presentacional: no acceden a red, servicios, almacenamiento, rutas, sesión ni reglas de negocio. Los nombres de tipos corresponden al paquete local candidato `0.0.0-local` construido el 2026-12-12.

## Base visual común

Las superficies de tarjeta de los Blocks usan `HlmCard` de Spartan Luma, y los controles de texto usan `HlmInput`; BL-04 usa además `HlmSelect`. En la hoja Luma actual las tarjetas usan radio `rounded-4xl` (26 px calculados), mientras `HlmInput` y `HlmSelect` usan `rounded-3xl` (22 px calculados). Es una jerarquía deliberada entre superficies y controles del estilo Luma; los ejemplos no recrean esos radios con CSS local. El host mantiene los labels visibles y los nombres accesibles.

## BL-01 · Encabezado de página

- **API:** `BigsoPageHeaderComponent` (`bigso-page-header`): `title` requerido; `description`, `actionLabel`, `breadcrumbs`, `headingLevel` opcionales; emite `action`.
- **Base reutilizada:** Breadcrumb de Spartan, `BigsoButtonComponent` y `BigsoLinkComponent`.
- **Host:** aporta ruta, permisos, etiqueta y operación. `headingLevel` admite 1, 2 o 3; el valor predeterminado 1 conserva el contrato P0.
- **Estados/límites:** texto largo y acción se envuelven; sin header global ni navegación.
- **Referencia:** PatternFly Page Header; TailAdmin páginas de colección; shadcn dashboard. Fuentes/versiones fijadas en [catálogo](catalogo-blocks.md#fuentes-rectoras).

## BL-02 · Resumen de métricas

- **API:** `BigsoMetricsComponent` (`bigso-metrics`), `metrics: readonly BigsoMetric[]`, `label`, `emptyMessage`, `errorMessage`. `BigsoMetric` contiene `label`, `value`, `context?`, `trend?`, `trendTone?` y `state?: ready | loading | empty | error`.
- **Base reutilizada:** `BigsoStatusComponent`; superficies Luma/variables de color semánticas.
- **Host:** entrega valores/contexto/tendencia ya calculados y el estado. El bloque no calcula ni infiere variaciones.
- **Estados/límites:** loading, empty y error por tarjeta; distribución responsive de 1 a 4 columnas; 2–4 elementos por contrato.
- **Referencia:** TailAdmin dashboard/KPI, shadcn dashboard, Preline KPI y Carbon data presentation.

## BL-03 · Panel de gráfica

- **API:** `BigsoChartPanelComponent` (`bigso-chart-panel`): `id`, `title`, `description`, `summary`, `state`, `emptyMessage`, `errorMessage`; proyecta una gráfica pública; sin outputs.
- **Base reutilizada:** `BigsoNoticeComponent` y gráfica integrada `BigsoSeriesChartComponent` u otra API de chart pública.
- **Host:** proporciona serie, periodo, datos y controles externos. `summary` debe describir el resultado en texto cuando la gráfica no baste para comprender los datos.
- **Estados/límites:** ready/loading/empty/error; no incorpora biblioteca nueva, controles de periodo ni cálculos.
- **Referencia:** composición analítica TailAdmin/Preline, implementada con la gráfica ya integrada en Bigso UI.

## BL-04 · Búsqueda y filtros

- **API:** `BigsoFilterBarComponent` (`bigso-filter-bar`): `id`, `label`, `searchLabel`, `submitLabel`, `clearLabel`, `total`, `filters`, `model`; emite `modelChange`. Tipos: `BigsoFilterDefinition { key, label, options }`, `BigsoFilterOption { value, label }`, `BigsoFilterModel { query, filters }`.
- **Base reutilizada:** elementos semánticos `form` e `input[type=search]` con `HlmInput`, `HlmSelect` para filtros, `HlmCard` para la superficie y `BigsoButtonComponent`.
- **Host:** mantiene el modelo, aplica búsqueda al enviar y define la búsqueda de datos. Los cambios de filtros se emiten al cambiar la selección; el texto aún no enviado se conserva; limpiar emite el modelo vacío.
- **Estados/límites:** resultado, cantidad, etiqueta y valor de filtros activos; layout de controles adaptable; hasta 3 filtros tipados. No guarda filtros ni solicita datos.
- **Referencia:** PatternFly Toolbar/Filters, Carbon Search/Filtering y Preline Filter Bars.

## BL-05 · Panel de tabla de datos

- **API:** `BigsoDataTablePanelComponent` (`bigso-data-table-panel`): `title?`, `description?` y proyección de contenido; no sustituye `BigsoDataTableComponent`.
- **Base reutilizada:** `BigsoDataTableComponent` (contrato P0 sin cambios), con caption semántico, orden, paginación, estados, scroll local y acciones controladas.
- **Host:** conserva columnas, datos, modelo, permisos y handlers. Puede colocar un `bigso-filter-bar` por encima como responsabilidad separada.
- **Estados/límites:** los estados son los del componente P0; no añade selección, exportación, virtualización ni preferencias persistidas.
- **Referencia:** PatternFly Table/Toolbar, Carbon Data Table, shadcn Data Table y Preline Tables.

## BL-06 · Formulario por secciones

- **API:** `BigsoFormSectionComponent` (`bigso-form-section`): `id`, `title`, `description`, `error`, `submitting`, `saveLabel`, `cancelLabel`; emite `save` y `cancel`; proyecta campos y contenido marcado `bigsoFormActions`.
- **Base reutilizada:** `HlmCard`, `BigsoButtonComponent`, `<form>` semántico y controles públicos de Spartan/Bigso suministrados por el host; los ejemplos del runbook usan `HlmInput`.
- **Host:** crea el modelo, campos, validadores, ayuda específica y acciones. La sección emite intención de guardar/cancelar; no valida reglas de dominio ni persiste.
- **Estados/límites:** el estado `submitting` marca el botón de guardar como busy; el error se presenta como alerta. El host puede envolver el bloque en página o diálogo (sin anidar otro `<form>`).
- **Referencia:** Carbon/PatternFly Forms y Preline Create/Edit/Settings.

## BL-07 · Resumen de detalle

- **API:** `BigsoDetailSummaryComponent` (`bigso-detail-summary`): `label`, `groups: readonly BigsoDetailGroup[]`. Cada grupo trae `title` e `items`; cada item trae `label` y `value`.
- **Base reutilizada:** `<dl>/<dt>/<dd>` semánticos y tokens/superficies Luma.
- **Host:** proporciona contenido de solo lectura y formato de fechas/valores.
- **Estados/límites:** grupos apilados, valores en 1–2 columnas; sin edición ni navegación.
- **Referencia:** PatternFly Description List/primary-detail, Preline Description Lists y TailAdmin detalle de producto/factura.

## BL-08 · Actividad reciente

- **API:** `BigsoActivityFeedComponent` (`bigso-activity-feed`): `id`, `title`, `items`, `emptyMessage`. `BigsoActivityItem` tiene `id`, `dateTime` ISO, `dateLabel`, `description`, `actor?` y `status?`.
- **Base reutilizada:** lista semántica `<ol>/<li>`, `<time datetime>` y tokens Luma.
- **Host:** entrega lista ya ordenada y textos/fechas localizados.
- **Estados/límites:** lista y empty; sin reloj/realtime, ordenamiento automático, agrupamiento ni paginación. El host da `id` único si renderiza más de una instancia.
- **Referencia:** TailAdmin Activity/Support, Preline Activity Feeds/Timelines y Carbon data presentation.

## BL-09 · Catálogo de integraciones

- **API:** `BigsoIntegrationGridComponent` (`bigso-integration-grid`): `label`, `integrations`; emite `action: { id, action: 'connect' | 'disconnect' }`. `BigsoIntegration` contiene `id`, `name`, `description`, `status`, `actionLabel?`, `icon?`; status es `available | connected | disabled | pending | error`.
- **Base reutilizada:** `BigsoButtonComponent`, `BigsoStatusComponent` y superficies Luma.
- **Host:** aporta logotipo/icono, estado, autorización y conexión real; ejecuta OAuth/servicio al recibir intención. Los estados estáticos silencian el anuncio automático opcional de `BigsoStatusComponent`; el host puede conservar el anuncio automático cuando el error resulte de una interacción.
- **Estados/límites:** conectado/disponible/deshabilitado/pendiente/error; pendientes y deshabilitadas bloquean acción; no maneja secretos, OAuth ni permisos.
- **Referencia:** TailAdmin Integrations, Preline Integrations y composiciones shadcn de dashboard.

## BL-10 · Formularios de acceso

- **API:** `BigsoAuthCardComponent` (`bigso-auth-card`): `id`, `variant`, `headingLevel`, `description`, `error`, `actionLabel`, `submitting`; emite `submit: Event`. `variant` es `sign-in | sign-up | reset-password | one-time-code`; identidad/campos se proyectan, y contenido auxiliar puede usar `bigsoAuthIdentity`/`bigsoAuthActions`.
- **Base reutilizada:** `HlmCard`, `<form>`/autocomplete semánticos, `HlmInput` para los campos de texto y `BigsoButtonComponent` con estado loading.
- **Host:** define campos, validación, política de clave, destinos y envío. El submit solo emite evento; no crea sesión ni llama backend.
- **Estados/límites:** la validación nativa depende de los controles host; error anunciado, `submitting` en `aria-busy` y botón bloqueado. Para OTP se usa un único control nativo con `autocomplete="one-time-code"`.
- **Referencia:** shadcn Login Blocks, TailAdmin Authentication y Preline forms.

## BL-11 · Llamado a la acción

- **API:** `BigsoCtaSectionComponent` (`bigso-cta-section`): `title`, `description`, `actionLabel`; emite `action`; permite un contenido secundario con slot `bigsoCtaSecondary`.
- **Base reutilizada:** `BigsoButtonComponent` y superficies/token Luma/Bigso.
- **Host:** aporta el mensaje, el destino, la acción y contenido opcional.
- **Estados/límites:** una composición que se adapta a columna en móvil; sin gradientes promocionales ni branding adicional.
- **Referencia:** Preline Marketing CTA y secciones de conversión TailAdmin.

## BL-12 · Comparación de planes

- **API:** `BigsoPlanComparisonComponent` (`bigso-plan-comparison`): `label`, `plans`, `actionLabel`; emite `select: string` con ID del plan. `BigsoPlan` trae `id`, `name`, `price`, `period?`, `features` y `highlighted?`.
- **Base reutilizada:** `BigsoButtonComponent`, `BigsoBadgeComponent` y superficies Luma.
- **Host:** suministra precios, prestaciones, reglas y la operación que sigue a selección.
- **Estados/límites:** 2–3 tarjetas comparables; apilado en móvil y destacado opcional; no calcula, factura, cambia trial ni alterna ciclos.
- **Referencia:** TailAdmin Pricing, Preline Pricing Cards/Tables y Carbon data presentation.

## Versión de fuentes

Spartan se fija en `1.11.2`; Bigso Corporate Design System v2.3/YAML de `brand` es norma; las fuentes PatternFly, Carbon, TailAdmin, shadcn/ui y Preline y sus URLs quedaron capturadas con fecha 2026-12-12 en el [catálogo](catalogo-blocks.md#fuentes-rectoras). Las fuentes de inspiración informan estructura/interacción; el código y los estilos se basan en Spartan/Bigso.

## Segunda tanda aprobada — BL-13 a BL-17

### BL-13 · Selector de personas

- **API:** `BigsoPeoplePickerComponent` (`bigso-people-picker`): `id`, `label`, `placeholder`, `emptyMessage`, `multiple`, `options`, `value`; emite `valueChange` con IDs. `BigsoPersonOption` define `id`, `name`, `detail?`, `initials?`, `avatarUrl?` y `status?`.
- **Base reutilizada:** Spartan `HlmCombobox`/`HlmComboboxMultiple`, `HlmAvatar`; `BigsoBadge` para estado.
- **Host/límites:** aporta opciones, selección inicial y directorio; sin búsqueda remota, permisos, grupos ni carga de directorio.

### BL-14 · Lista de adjuntos

- **API:** `BigsoAttachmentListComponent` (`bigso-attachment-list`): `id`, `title`, `description`, `items`, `selectable`, `multiple`, `selectLabel`, `emptyMessage`; emite `filesSelected` y `action`. `BigsoAttachmentItem` define id/nombre/tamaño/descripción/estado/progreso.
- **Base reutilizada:** Spartan `HlmAttachment`, `HlmProgress` y `HlmInput`.
- **Excepción/límites:** input nativo `type=file` encapsulado y abierto desde un botón accesible Spartan; Spartan no exporta selector de archivos. El host gestiona carga, cancelación/reintento/eliminación y transporte; el demo no sube archivos.

### BL-15 · Filtro de período

- **API:** `BigsoDateRangeFilterComponent` (`bigso-date-range-filter`): `id`, `label`, `placeholder`, `clearLabel`, `value`, `minDate`, `maxDate`, `numberOfMonths`; emite `valueChange` con rango o null.
- **Base reutilizada:** Spartan `HlmDateRangePicker`/CalendarRange y sus piezas Popover/trigger.
- **Host/límites:** recibe y aplica el rango al consultar. Sin presets, consulta ni zona horaria de negocio.

### BL-16 · Formulario por pasos

- **API:** `BigsoStepFormComponent` (`bigso-step-form`): `id`, `title`, `description`, `steps`, `currentStep` (base 1), `canAdvance`, `submitting`, etiquetas; emite `previous`, `next`, `submit`. `BigsoFormStep` contiene `id`, `title`, `description?`.
- **Base reutilizada:** Spartan `HlmProgress`, `BigsoFormSection` y `BigsoButton`.
- **Host/límites:** controla paso, contenido proyectado, validación y avance; el componente presenta `aria-current=step` y porcentaje. Sin workflow, validación, almacenamiento ni lógica de negocio.

### BL-17 · Conversación y compositor

- **API:** `BigsoConversationComponent` (`bigso-conversation`): mensajes, `draft`, etiquetas; emite `draftChange`, `send` y `filesSelected`. `BigsoConversationMessage` contiene id, autor, texto, hora, alineación y nombres de adjuntos.
- **Base reutilizada:** Spartan `HlmCard`, `HlmMessage`, `HlmMessageScroller`, `HlmBubble`, `HlmAvatar`, `HlmTextarea` y `BigsoButton`. La Card aporta superficie Luma; el scroller no dibuja un segundo marco.
- **Excepción/límites:** selector nativo `type=file` encapsulado y activado por botón Spartan por ausencia de API pública. Enter envía; Shift+Enter conserva salto de línea; la composición IME se respeta. Host conserva transporte, persistencia y adjuntos.
