# Catálogo inicial de componentes

Este catálogo refleja el MVP aceptado en ADR-0010 y el piloto local. No representa todos los componentes objetivo del sistema.

| Componente | Ownership | Estado | Mantenedor | Paquete o producto | Uso |
|---|---|---|---|---|---|
| `BigsoButtonComponent` (`bigso-button`) | Incorporado a `@bigso/ui` para el piloto; promoción pendiente | **Piloto** | **Carlos Montes (provisional)** | `@bigso/ui` | Acción de interfaz con variantes primary/secondary/ghost/destructive, tamaño y ancho configurables, disabled/loading, foco visible y tokens de tema. Usado por acceso, formularios IAM, dashboard y acciones de productos. No contiene acciones de negocio. |
| `BigsoTextFieldComponent` (`bigso-text-field`) | Incorporado a `@bigso/ui` para el piloto; promoción pendiente | **Piloto** | **Carlos Montes (provisional)** | `@bigso/ui` | Input nativo con etiqueta, ayuda/error asociados, tipos comunes, disabled/read-only, autocompletado, foco visible y temas. Reemplaza campos de IAM del piloto; el valor permanece en la página host. |
| `BigsoSelectComponent` (`bigso-select`) | Incorporado a `@bigso/ui` para el piloto; promoción pendiente | **Piloto** | **Carlos Montes (provisional)** | `@bigso/ui` | Select nativo con opciones tipadas, placeholder, etiqueta visible u oculta, ayuda/error y cambios emitidos al host. Reemplaza selectores de rol en IAM. |
| `BigsoCheckboxComponent` (`bigso-checkbox`) | Incorporado a `@bigso/ui` para el piloto; promoción pendiente | **Piloto** | **Carlos Montes (provisional)** | `@bigso/ui` | Checkbox nativo con etiqueta proyectada, estado marcado/mixto/disabled, ayuda/error asociados, `aria-invalid` y foco visible. El host conserva ambos estados y la lógica del grupo. Reemplaza casillas de acceso a aplicaciones en IAM. |
| `BigsoPanelComponent` (`section[bigsoPanel]`) | Incorporado a `@bigso/ui` para el piloto; promoción pendiente | **Piloto** | **Carlos Montes (provisional)** | `@bigso/ui` | Superficie de sección con borde, radio, espaciado y sombra desde tokens claro/oscuro. El host compone encabezado y contenido. Migra paneles de IAM, dashboard y productos. |
| `BigsoCardComponent` (`article[bigsoCard]`) | Incorporado a `@bigso/ui` para el piloto; promoción pendiente | **Piloto** | **Carlos Montes (provisional)** | `@bigso/ui` | Superficie de contenido conforme a `card-default`: fondo, borde, radio, sombra y padding de 24 px desde tokens. El host conserva el contenido y la composición de la lista/cuadrícula; no redefine la superficie ni su padding. |
| `BigsoIconTileComponent` (`bigso-icon-tile`) | Incorporado a `@bigso/ui` para el piloto; promoción pendiente | **Piloto** | **Carlos Montes (provisional)** | `@bigso/ui` | Contenedor decorativo para iconos SVG o iniciales de métricas y módulos; tamaños 40/44 px, color/superficie semánticos claro/oscuro y `aria-hidden` integrado. No contiene datos ni comportamiento de negocio. |
| `BigsoEmptyStateComponent` (`div[bigsoEmptyState]`) | Incorporado a `@bigso/ui` para el piloto; promoción pendiente | **Piloto** | **Carlos Montes (provisional)** | `@bigso/ui` | Presentación accesible para un resultado vacío, con anuncio de estado y tokens de texto/superficie. El mensaje y la condición los define el host. |
| `BigsoBadgeComponent` (`bigso-badge`) | Incorporado a `@bigso/ui` para el piloto; promoción pendiente | **Piloto** | **Carlos Montes (provisional)** | `@bigso/ui` | Etiqueta pasiva de metadatos con fondo/texto de marca y tokens. No anuncia cambios ni sustituye estados de disponibilidad; usado para tipo de producto y rol protegido. |
| `BigsoStatusComponent` (`bigso-status`) | Incorporado a `@bigso/ui` para el piloto; promoción pendiente | **Piloto** | **Carlos Montes (provisional)** | `@bigso/ui` | Insignia semántica `success`, `warning`, `error` o `info` con indicador, texto proyectado y anuncio accesible. |
| `BigsoNoticeComponent` (`bigso-notice`) | Incorporado a `@bigso/ui` para el piloto; promoción pendiente | **Piloto** | **Carlos Montes (provisional)** | `@bigso/ui` | Contenedor semántico para información, éxito, advertencia y error. El host controla cuándo aparece y el mensaje que contiene. |
| `BigsoDisclosureComponent` (`bigso-disclosure`) | Incorporado a `@bigso/ui` para la referencia del sistema; promoción pendiente | **Piloto** | **Carlos Montes (provisional)** | `@bigso/ui` | Disclosure nativo basado en `<details>/<summary>`, con superficie, foco y tema desde tokens. El host aporta el resumen y el contenido; el navegador conserva teclado y semántica nativos. |
| `BigsoLinkComponent` (`bigso-link`) | Incorporado a `@bigso/ui` para el piloto; promoción pendiente | **Piloto** | **Carlos Montes (provisional)** | `@bigso/ui` | Enlace nativo con variantes primary/secondary/quiet/text/muted/skip/resource, forma rounded/pill, descarga y navegación SPA para rutas internas. El host define destinos y acciones; para fragmentos internos habilita `anchorScrolling` en Angular Router. |
| `BigsoProductLinkComponent` (`bigso-product-link`) | Incorporado a `@bigso/ui` para el piloto; promoción pendiente | **Piloto** | **Carlos Montes (provisional)** | `@bigso/ui` | Fila accesible de producto con nombre, descripción, marca, destino y navegación interna/externa configurados por el host. Usada en dashboard, aplicaciones y productos. |
| `BigsoProfileMenuComponent` (`bigso-profile-menu`) | Mantenido en `@bigso/ui`; promoción pendiente | **Piloto** | **Carlos Montes (provisional)** | `@bigso/ui` | Identidad, tenant, enlaces de perfil/ajustes/ayuda, overflow de aplicaciones accesible y solicitudes de logout. El `id` permite relacionar el control del overflow con su grupo. Integrado localmente en `mi-bigso-frontend`; sus outputs se conectan a servicios del host. |
| `BigsoMarketingCtaSurfaceComponent` (`bigso-marketing-cta-surface`) | Incorporado a `@bigso/ui` para el piloto; promoción pendiente | **Piloto** | **Carlos Montes** | `@bigso/ui` | Superficie presentacional de CTA con tokens por tema, gradiente, radio, padding y adaptación responsive. Solo proyecta contenido: el host conserva copy, enlaces, logo y composición editorial. |
| `BigsoSidebarComponent` (`bigso-sidebar`) | Incorporado a `@bigso/ui` para el piloto; promoción pendiente | **Piloto** | **Carlos Montes (provisional)** | `@bigso/ui` | Presenta tenant y navegación configurada. El host filtra enlaces por permisos y define rutas; no contiene lógica del producto. |
| `BigsoSiteHeaderComponent` (`bigso-site-header`) | Incorporado a `@bigso/ui` para el piloto; promoción pendiente | **Piloto** | **Carlos Montes (provisional)** | `@bigso/ui` | Presenta marca, navegación responsive y acción configuradas por la página host. No decide rutas ni acciones de negocio. |
| `BigsoConfirmDialogComponent` (`bigso-confirm-dialog`) | Incorporado a `@bigso/ui` para el piloto según ADR-0026 | **Piloto** | **Carlos Montes** | `@bigso/ui` | Confirmación modal con `<dialog>` nativo, cancelar/confirmar, variante destructiva, temas por tokens y foco inicial seguro. Emite intenciones; el host conserva las operaciones y decide cuándo cerrar tras confirmar. |

## Contrato resumido del menú compartido

### Datos de entrada

- `user: BigsoProfileUser` — `name`, `email`, `initials`.
- `tenants: BigsoTenantOption[]` — `id`, `name` y `role` opcional.
- `currentTenantId: string` — tenant activo.
- `activeApplications: BigsoActiveApplication[]` — `appId`, `name` y `logoUrl` nullable.
- `currentApplicationName: string` — nombre de la aplicación anfitriona.
- `pending: boolean` y `tenantSwitchPending: boolean` — estado de las operaciones iniciadas por el host.

### Intenciones emitidas

- `tenantSelected(id)` solicita cambiar tenant.
- `profileRequested`, `settingsRequested` y `helpRequested` solicitan acciones de navegación.
- `logoutRequested(scope)` emite `application` o `global`; la biblioteca no revoca sesiones.

La guía completa, instalación local y responsabilidades del host están en [`guia-de-uso.md`](guia-de-uso.md). La propiedad, copia y promoción se rigen por [`component-ownership.md`](component-ownership.md).

## Bloques del catálogo en Maia

Piezas de `@bigso/ui` en estado Piloto, a cargo de Carlos Montes. Los estilos se generaron con Spartan CLI 1.10.0 y Maia. [Evidencia de navegador y consumidor](verificaciones/referencia-spartan-maia.md).

| Exportación | Contrato de consumo | Procedencia y accesibilidad |
|---|---|---|
| `BigsoAdminLayoutComponent` | Grupos de navegación visibles o plegables, `sheetTitle`, regiones proyectadas `bigsoAdminBrand`, `bigsoAdminHeader`, `bigsoAdminFooter` y contenido. `contentIncludesMain` preserva el `main` del producto. `mobileNavigation` avisa de la activación de un enlace móvil. La ruta puede configurar la barra de iconos con `provideBigsoAdminCompactSidebar()`. | Sidebar, Sheet, Button, Collapsible y Tooltip de Spartan. Enlace activo con `aria-current`, botón móvil de 44 px y cierre con Escape y retorno de foco. En modo de iconos, los enlaces conservan nombre accesible y muestran la etiqueta al enfocar. |
| `BigsoMaiaCardImports` | `hlmCard`, `hlmCardHeader`, `hlmCardTitle`, `hlmCardDescription`, `hlmCardContent`, `hlmCardAction` y `hlmCardFooter` | Card de Spartan. El consumidor aporta encabezados semánticos. |
| `BigsoTabsImports` | `hlmTabs` con pestaña inicial, lista, disparadores y panel por clave | Tabs de Spartan y Brain. La lista recibe nombre accesible, admite flechas y las acciones tienen altura de 44 px en la referencia. |
| `BigsoProgressImports` | `hlmProgress` con porcentaje y `hlmProgressIndicator` | Progress de Spartan y Brain. El consumidor aporta el nombre de la meta y puede desactivar transiciones con movimiento reducido. |
| `BigsoTableComponent` | `caption`, `columns`, `rows`, `emptyMessage`, selección opcional con `selectionId` único por instancia y `selectedIds`, y columna `actions`. Una fila puede aportar `action` con etiqueta y enlace opcional. Sin enlace, el botón emite `rowAction` con el ID. | Table de Spartan, encabezados nativos, casillas, botones y enlaces Bigso. Contenedor con desplazamiento horizontal. El anfitrión conserva búsqueda, orden y acciones. |
| `HlmTableImports` | Directivas de tabla Maia para componer celdas con componentes compartidos. El producto aporta encabezados, nombre accesible, celdas y datos. | Table de Spartan con contenedor desplazable. El portal la usa para componer `BigsoProductLinkComponent` y `BigsoStatusComponent` en las filas. |
| `HlmInputImports` | Campo de entrada Maia. El consumidor vincula la etiqueta, el valor, la ayuda y los errores. | Input de Spartan y Brain. El piloto mantiene 44 px de altura y texto de 16 px con puntero táctil. |
| `BigsoSeriesChartComponent` | `label`, `points`, `kind` de línea o barras y `emptyMessage`. Cada punto tiene etiqueta y valor. | Chart de Spartan sobre TanStack Charts. Nombre accesible y datos textuales desplegables. El consumidor selecciona el período y provee los valores. |
| `BigsoCartesianChartComponent` | `label`, `series`, `kind` y `unit`. Una serie tiene etiqueta y puntos con `label`, `value` y `start` en los intervalos. Admite línea, área, barra, horizontal, agrupada, apilada e intervalo. | Chart de Spartan y marcas de TanStack 0.16.0. Leyenda visible con varias series, datos desplegables por teclado y estado vacío. |
| `BigsoPolarChartComponent` | `id`, `label`, `series`, `kind`, `unit`, `limit` y `showLegend`. Pie y anillo leen la primera serie, el radar admite comparación y los anillos concéntricos leen las métricas de la primera serie. | Chart de Spartan y marcas polares de TanStack 0.16.0. El radar conserva dominios al cambiar la visibilidad. Datos desplegables, categorías visibles y mensaje al ocultar todas las series. |
| `BigsoLocationMapComponent` | `label`, `selectionLabel` y `locations` con `id`, `label`, `detail`, `x` y `y`. Una región añade `outline` con los puntos del polígono en el sistema de coordenadas `320 × 210`. | SVG esquemático propio con botones de Spartan. Selección por teclado o tacto, detalle textual anunciado, estado vacío. Datos y trazados provistos por el consumidor. |
| `BigsoCarouselImports` | Contenedor, contenido, diapositivas, controles y señal de la diapositiva activa. | Carousel de Spartan y Embla. Mercados etiqueta las diapositivas, anuncia la posición y adapta la duración a movimiento reducido. |
| `BigsoDialogImports` | Disparador, portal, encabezado, título, descripción, cierre y pie. | Dialog de Spartan. Brain y CDK manejan Escape, fondo y restauración de foco. El consumidor controla el formulario y el guardado. |
| `BigsoRouteMapComponent` | `label` y `stops` con etiqueta y coordenadas internas por parada. | Diagrama estático con tokens Maia y lista visible de paradas. La lista explica el recorrido cuando no se puede leer la figura. |

## Componentes del piloto

ADR-0020, ampliado el 2026-12-07, fija una excepción para `mi-bigso-frontend`: todo componente visual de interfaz consumido por el piloto debe venir de `@bigso/ui`; páginas y composiciones de producto permanecen en la aplicación. La regla cubre controles, navegación, tarjetas, estados y patrones visuales reutilizables. Si falta un componente, se agrega a `@bigso/ui` con su contrato, accesibilidad, temas, documentación y evidencia antes de usarlo en el piloto.

El botón de acceso y acciones no destructivas, todos los enlaces, las filas de producto, los campos/selectores/casillas de IAM, paneles, tarjetas de datos, indicadores, estados vacíos, avisos, sidebar (incluido su backdrop), encabezado y menú de perfil se consumen desde `@bigso/ui`, todos en estado **Piloto**. Las acciones destructivas IAM usan la variante `destructive`, con tokens de error accesibles definidos por ADR-0022. La estructura de la landing, logotipos, ilustraciones editoriales estáticas y motivos decorativos únicos permanecen como composición del piloto; no son controles ni patrones reutilizables y no reemplazan componentes de la biblioteca. Las tarjetas reales de producto sí usan `BigsoCard` y sus etiquetas usan `BigsoBadge`. La regla general de componentes propios por producto de ADR-0002 sigue aplicando al resto de consumidores.

Accordion Maia se distribuye mediante `BigsoAccordionImports`. Incluye contenedor, elemento, disparador y contenido. Brain gestiona el estado accesible y la activación por teclado. La vista FAQ usa modo múltiple y adapta foco, altura táctil y movimiento reducido.

`HlmBadgeImports` y `HlmButtonGroupImports` distribuyen las recetas Maia de Spartan CLI 1.10.0. `BigsoIconComponent` recibe `name` con lucideCheck, lucidePlus o lucideDownload y oculta el icono decorativo a lectores de pantalla. El anfitrión aporta la etiqueta de la acción.

### Spinner Maia

`HlmSpinnerImports` distribuye la receta oficial de Spartan con Lucide Loader disponible en Ng Icons 32.0.0. Acepta nombre accesible mediante `aria-label` y tamaños por clase. Respeta movimiento reducido. Evidencia en [Listas y carga](verificaciones/referencia-spartan-maia.md#listas-y-carga).
