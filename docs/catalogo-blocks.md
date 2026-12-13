# Catálogo de Blocks para Bigso UI

- Estado: **Aprobado por Carlos Montes el 2026-12-12; habilita la implementación acotada.**
- Fecha: 2026-12-12.
- Responsable: Carlos Montes.
- ADR: [ADR-0037](decisions/0037-catalogo-de-blocks.md).
- Alcance: definir el inventario y sus límites antes de construir los Blocks en `@bigso/ui` y mostrarlos en su runbook.
- Implementación: **cerrada localmente el 2026-12-12**. Ver [contratos públicos](blocks-api.md) y [evidencia](verificaciones/blocks-local-2026-12-12.md).

## Criterio de composición

Un Block es una sección de interfaz reutilizable que combina componentes existentes para completar una tarea o presentar un conjunto coherente de información. Conserva los contratos de sus componentes base y permite que el producto anfitrión proporcione datos, destinos, permisos y operaciones.

Los Blocks no contienen servicios, reglas de negocio, persistencia, autenticación, autorización ni decisiones de navegación. Se componen exclusivamente con componentes y tokens disponibles por las APIs públicas de Spartan/`@bigso/ui`. Los ejemplos usan datos ficticios locales. No se copian implementaciones de las fuentes de inspiración.

## Fuentes rectoras

| Fuente | Rol acordado | Aplicación a esta fase |
|---|---|---|
| Bigso Corporate Design System v2.3 / YAML vigente | Normativo | Colores, tipografía, espaciado y excepciones corporativas. Sin tokens visuales nuevos para imitar referencias. |
| Spartan v1.11.2 | Implementación | Brain, Helm, APIs y comportamiento de componentes ya instalado. Usar la hoja oficial Luma seguida de `@bigso/tokens/spartan-bigso.css`. |
| PatternFly 6 | Estructura | Jerarquía de página, cabecera, toolbar, tablas, formularios y detalle maestro. Adaptar las ideas al catálogo Angular existente. |
| Carbon Design System | UX | Comportamiento de búsqueda, filtrado, formularios, estados y acciones. Aplicar solo la interacción necesaria para cada bloque. |
| TailAdmin | Composición principal | Densidad, agrupación y jerarquía de paneles administrativos, métricas, gráficas, listados y formularios. El inventario ya capturado en `matriz-spartan-tailadmin.md` es la referencia congelada; no perseguir cada cambio del sitio. |
| shadcn/ui | Composición modular | Separación entre primitivas y secciones, tablas compuestas, dashboards y tarjetas de autenticación. |
| Preline UI | Composición complementaria | Variaciones de formularios, ajustes, integración, pricing y marketing. |

PatternFly describe cabeceras, navegación y secciones de página como estructura del page shell; por eso el encabezado global y el sidebar quedan para Layouts, no se cuentan como Blocks. Carbon distingue patrones de búsqueda, filtros y formularios. shadcn/ui documenta tablas como composiciones y ofrece bloques de dashboard y login; Preline distingue bloques/secciones de plantillas completas. Esas referencias guían la estructura, pero no sustituyen las APIs ni las reglas visuales de Bigso/Spartan.

Fuentes oficiales consultadas el 2026-12-12:

- [PatternFly — Page](https://www.patternfly.org/components/page/design-guidelines/), [Toolbar](https://pf6.patternfly.org/components/toolbar/) y [Table](https://staging-v6.patternfly.org/components/table/design-guidelines/).
- [Carbon — Filtering](https://www.carbondesignsystem.com/building-blocks/core/patterns/filtering), [Forms](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms), [Search](https://www.carbondesignsystem.com/building-blocks/core/patterns/search) y [Empty states](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states).
- [TailAdmin — App Layout](https://tailadmin.com/docs/app-layout) y [changelog oficial](https://tailadmin.com/docs/update-logs/react).
- [shadcn/ui — Data Table](https://ui.shadcn.com/docs/components/base/data-table), [Dashboard Blocks](https://ui.shadcn.com/blocks/dashboard) y [Login Blocks](https://ui.shadcn.com/blocks/login).
- [Preline — Data Display](https://preline.co/blocks/data-display/), [Form Pages & Settings](https://preline.co/blocks/forms/pages-and-settings/) y [Marketing Blocks](https://preline.co/blocks/marketing/).

## Inventario exacto aprobado

Son **12 Blocks**. Cada uno tendrá una ficha, un ejemplo principal en el runbook y solo las variantes enumeradas aquí. La API final se implementa con los tipos reales de Spartan/Angular.

| ID | Block | Composición y contrato | Estados y límites | Trazabilidad principal |
|---|---|---|---|---|
| BL-01 | **Encabezado de página** | Breadcrumb opcional, título, descripción opcional y acciones proyectadas. Recibe contenido; el host conserva rutas y handlers. | Título largo y acciones se envuelven en móvil. Un único `h1` de página; no contiene header global ni navegación lateral. | PatternFly PageHeader; TailAdmin páginas de colección; shadcn dashboard. |
| BL-02 | **Resumen de métricas** | Grupo responsive de 2–4 tarjetas con etiqueta, valor, contexto temporal opcional y cambio/trend textual opcional. Los datos y cualquier cálculo los aporta el host. | Variación con/sin trend; carga/ausencia/error se muestra dentro de cada tarjeta sin datos ficticios ni color como único indicador. Sin selector global de período. | TailAdmin dashboards; shadcn dashboard; Preline KPI cards; Carbon data presentation. |
| BL-03 | **Panel de gráfica** | Superficie Luma con título, descripción opcional, leyenda/resumen accesible y área para un chart público de Bigso UI. El periodo/control, datos y series llegan del host. | Presenta carga, sin datos y error en el mismo panel. Sin nueva librería de gráficas, cálculo de negocio ni controles internos implícitos. | TailAdmin analítica; Preline chart compositions; Spartan + charts ya integrados en Bigso UI. |
| BL-04 | **Barra de búsqueda y filtros** | Búsqueda con envío explícito, hasta 3 filtros tipados, resumen de filtros activos, total visible y limpiar todo. Modelo controlado con evento de cambio. | Filtros instantáneos para cambios simples; búsqueda se aplica al enviar. En móvil los controles se envuelven y siguen visibles. Sin filtros guardados, selección masiva ni llamadas HTTP. | PatternFly Toolbar/Filters; Carbon Search/Filtering; Preline Filter Bars. |
| BL-05 | **Panel de tabla de datos** | Encabezado opcional, tabla semántica, orden, paginación y acciones por fila si el host las proporciona. Recibe columnas/datos/control y emite cambios; admite un toolbar BL-04 encima, sin fusionar sus responsabilidades. | Datos, sin registros, sin coincidencias, carga y error/reintento. En móvil scroll local etiquetado. Sin selección masiva, exportación, virtualización ni preferencias persistidas de columnas. | PatternFly Table/Toolbar; Carbon Data Table; shadcn Data Table; Preline Tables. |
| BL-06 | **Formulario por secciones** | Grupos de campos con títulos, ayuda, errores asociados y acciones de guardar/cancelar proyectadas. Aloja controles existentes de UI; el host provee modelo y validación. | Crear/editar como contenido; inválido, enviando, error y guardado. El contenedor puede ser página o diálogo elegido por el host. Sin HTTP, reglas de dominio ni overlay propio. | Carbon Forms; PatternFly Forms; Preline Create/Edit y Settings. |
| BL-07 | **Resumen de detalle** | Conjunto de pares etiqueta/valor agrupados, con estado y acciones opcionales. Datos y formateo se suministran desde el host. | Vista responsive de una a varias columnas conservando orden de lectura. Solo lectura; no activa edición ni navega por sí mismo. | PatternFly Description List/primary-detail; Preline Description Lists; TailAdmin detalle de producto/factura. |
| BL-08 | **Actividad reciente** | Lista cronológica de eventos con fecha/hora, actor opcional, descripción y estado/icono opcionales. Orden y etiquetas provienen del host. | Lista vacía y una lista con varios actores/tipos. Sin polling, realtime, agrupación por fecha automática ni paginación en esta fase. | TailAdmin soporte/actividad; Preline Activity Feeds/Timelines; Carbon Data presentation. |
| BL-09 | **Catálogo de integraciones** | Grid de tarjetas con marca/icono aportado, nombre, descripción, estado y acción controlada conectar/desconectar. Emite intención; el host ejecuta OAuth o servicio. | Disponible, conectada, deshabilitada y acción pendiente/error. Sin credenciales, OAuth, secretos ni permisos propios. | TailAdmin Integrations; Preline Integrations; shadcn composiciones de dashboard. |
| BL-10 | **Formulario de acceso** | Tarjeta de formulario con identidad y contenido proyectables, campos y acciones aportados por el host. Un contrato de presentación con cuatro ejemplos: iniciar sesión, crear cuenta, recuperar contraseña y código de verificación. | Invalidación y envío como estados controlados; enlaces secundarios son destinos del host. Sin sesión, SSO, MFA real, política de contraseña, backend ni almacenamiento de credenciales. | shadcn Login Blocks; TailAdmin Authentication; Preline forms. |
| BL-11 | **Llamado a la acción** | Sección de título, texto, acción primaria y contenido visual opcional suministrados por el host. Un layout adaptable, sin variaciones de campaña. | Alineación y contenido se adaptan al ancho. Usa paleta/tokens Bigso y Luma; sin gradientes o superficies promocionales nuevas ni diseño de marca local. | Preline Marketing CTA; TailAdmin secciones de conversión. |
| BL-12 | **Comparación de planes** | Dos o tres tarjetas comparables con nombre, precio/duración, lista de prestaciones y acción de selección controlada. El host suministra precios y reglas. | Plan destacado opcional, contenido largo y ancho móvil apilado. Sin cobro, cambio de suscripción, trial, cálculo fiscal ni toggle mensual/anual global. | TailAdmin Pricing; Preline Pricing Cards/Tables; Carbon Data presentation. |

## Elementos fuera del inventario de Blocks

- **Application Shell, header global y sidebar:** forman el layout L01 y reutilizan los componentes ya disponibles; no se vuelven a construir como bloques independientes en esta fase.
- **Estados vacío, error y carga:** son estados de contenido de BL-02, BL-03, BL-05, BL-08 y BL-09. Se conservan los componentes públicos existentes; no cuentan como bloques adicionales.
- **Layout completo de dashboard, collection/CRUD, detalle o autenticación:** pertenece a la fase Layouts.
- **Páginas completas, rutas, navegación, permisos, negocio, datos reales, API, almacenamiento, publicación y migración del piloto:** fuera de este catálogo.
- **Selección masiva, filtros avanzados/guardados, drag-and-drop, virtualización y personalización de columnas:** requieren un caso producto y un catálogo separado.

### Relación con el catálogo de demostración P0

Este inventario no elimina ni migra contratos o exports ya entregados en P0. La clasificación aprobada solo delimita qué compone la nueva fase:

| Elementos P0 | Tratamiento en esta fase |
|---|---|
| B01 AppSidebar y B02 GlobalHeader | Se conservan y se componen dentro del Application Shell de la fase Layouts; no se reimplementan como BL. |
| B03 PageHeader | Se conserva; corresponde a BL-01. |
| B04 FilterToolbar | Se conserva; corresponde a BL-04. |
| B05 DataTable | Se conserva; corresponde a BL-05. |
| B06 EmptyState, B07 ErrorState y B08 LoadingState | Se conservan como piezas compartidas y aparecen como estados dentro de los Blocks aplicables; no se duplican ni se eliminan. |

Los números BL identifican este catálogo y no sustituyen IDs ni APIs del P0.

## Criterios de cierre de la fase Blocks

1. Los 12 contratos se implementan, se exportan por la API pública de `@bigso/ui` y se documentan; los 12 ejemplos se muestran en el runbook del mismo repositorio y solo usan entradas públicas.
2. Cada ficha incluye: API Angular real, componentes Spartan usados, inputs/eventos, estados, responsabilidad del host, fuente/versionado de referencia y límites.
3. Cada block tiene al menos un ejemplo principal y solo las variantes/estados enumerados en el catálogo. Los cuatro flujos BL-10 son ejemplos del mismo contrato de presentación.
4. Los ejemplos se revisan en claro y oscuro a 375×812 y 1440×900; se verifican keyboard/foco en interacciones, semántica/nombres y axe focalizado. No se requiere repetir una auditoría VoiceOver integral ya cerrada para P0.
5. La biblioteca y el runbook pasan instalación estricta desde lockfile y build de producción. No se publica ni se migra el piloto.
6. Cada adaptación ajena queda trazada por fuente/versión/uso; no se copia código, marca o assets sin revisión de licencia.

Con esto se cierra el alcance de Blocks. Cualquier candidato nuevo requiere actualizar este catálogo y una aprobación aparte antes de implementarse. Layouts se especifica después como una fase distinta.

## Estado de cierre

Los 12 contratos están exportados por la API pública y tienen una demostración identificada por BL en `apps/p0-demo/src/blocks.ts`, accesible desde `/?demo=blocks`. El piloto y la publicación permanecen fuera de esta fase. La verificación de producción, responsive, temas, teclado y Lighthouse/axe-core queda registrada en [evidencia de cierre](verificaciones/blocks-local-2026-12-12.md). La siguiente fase es definir el catálogo y los límites de Layouts mediante una decisión aparte; este ADR no autoriza su implementación.

## Segunda tanda aprobada — BL-13 a BL-17

| ID | Block | Contrato y límites | Base Spartan/Bigso |
|---|---|---|---|
| BL-13 | Selector de personas | Selección controlada única o múltiple desde opciones del host; emite IDs. Sin directorio ni búsqueda remota. | Combobox, Avatar, Bigso Badge |
| BL-14 | Lista de adjuntos | Presenta nombre, estado y progreso; emite selección y acciones. El host hace la carga. | Attachment, Progress, Input; selector nativo encapsulado |
| BL-15 | Filtro de período | Rango controlado con límites y meses configurables; sin presets ni consulta. | DateRangePicker Spartan |
| BL-16 | Formulario por pasos | Host controla paso, validación y contenido; Block presenta progreso y navegación. | Progress, FormSection, Bigso Button |
| BL-17 | Conversación y compositor | Mensajes controlados; emite texto y selección de archivos. Sin transporte, realtime ni persistencia. | Message, MessageScroller, Avatar, Textarea, Button; selector nativo encapsulado |

La implementación local y el contrato detallado quedan en [ADR-0038](decisions/0038-segunda-tanda-de-blocks.md) y [API de Blocks](blocks-api.md#segunda-tanda-aprobada--bl-13-a-bl-17). La tanda amplía el inventario a 17; no cambia el alcance de Layouts.
