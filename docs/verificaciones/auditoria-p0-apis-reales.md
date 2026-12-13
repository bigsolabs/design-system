# Auditoría P0 — APIs reales y brechas previas a implementación

Fecha 2026-12-11. Responsable Carlos Montes. Alcance completo del [catálogo P0](../catalogo-p0.md). Distribución aceptada en ADR-0033. Lectura estática del checkout real de UI y piloto, no del staging temporal.

**Resultado:** hay material reutilizable, pero ninguna pieza se acredita como Luma por esta auditoría. Conservar significa conservar responsabilidad, semántica o API útil, no certificar todos los estados. Adaptar es trabajo pendiente. Falta incluye tanto código ausente como un contrato o prueba no acreditado.

No se movió ni implementó código, no se generaron recetas y no se ejecutaron pruebas de runtime. Las pruebas citadas fueron inspeccionadas, no reejecutadas. La auditoría no declara G1 completa en viabilidad ejecutable de Luma.

## Evidencia y procedencia

Biblioteca `/Users/cmontes/BIGSO/@bigso/ui-angular`. Fuente base `projects/ui-angular/src/lib/`. El [manifiesto de fuentes con SHA-256](auditoria-p0-fuentes.json) permite identificar el contenido leído. `public-api.ts` determina qué es público, un index interno no basta.

Paquete `@bigso/ui@0.0.0-local`, entrada única `.`, `sideEffects: false`, build con ng-packagr. Peers Angular/CDK 22.3.0, Brain 1.11.2, Ng Icons/Lucide 32.0.0 y tokens 0.0.0-local. Incluye peers TanStack y Embla aunque no son necesarios para el P0. Evaluar su efecto en instalación, sin eliminarlos ni dividir paquete en esta auditoría. No ampliar compatibilidad.

La fuente de Helm declara CLI 1.10.0 y Maia, con aviso MIT incluido en ng-package.json. El piloto configura style=maia. La CLI instalada contiene `style-luma.css`, evidencia de material oficial Luma disponible, no de recetas regeneradas ni de consumo Luma válido. Los contratos C19/C24/C25 deben cotejarse con recetas de esa versión antes de inventar exports.

El adaptador CSS del piloto enlaza colores a brand pero también vuelve a asignar radios de Tailwind a la escala corporativa. Esto requiere revisión contra ADR-0032, no basta cambiar style=maia por luma. No se cuantifica una diferencia visual Luma por componente sin generación/compilación posterior.

## Componentes, bloques y layouts

En la columna fuente, los nombres son relativos a la base de biblioteca indicada arriba. También se inspeccionaron los exports raíz y fuentes de producto para distinguir API de composición local.

### Componentes

| ID | API real / estado observado | Conservar | Adaptar a Luma | Falta | Fuentes |
|---|---|---|---|---|---|
| C01 Button | BigsoButtonComponent: variant primary/secondary/ghost/destructive, size medium/large, loading/disabled, type y aria*. HlmButton: variant default/outline/secondary/ghost/destructive/link, tamaños default/xs/sm/lg/icon*. | Semántica nativa, bloqueo disabled \|\| loading y nombre proyectado del wrapper. | Receta Luma y correspondencia explícita entre las dos nomenclaturas. EX01/EX03. | Small en wrapper, contrato único recomendado sin romper imports existentes, pruebas de duplicado/nombre y targets por tamaño. HlmButton no aporta input loading. | `button/button.component.ts` · `spartan/button/lib/hlm-button.ts` · `button/button.component.spec.ts` |
| C02 IconButton | Composición posible con HlmButton size icon* y BigsoIconComponent(name: lucideCheck/lucidePlus/lucideDownload). No clase IconButton pública. | Composición sobre botón y Ng Icons existente. | Tamaño/estados Luma, EX03/EX05 y nombre obligatorio. | Ficha de receta pública y prueba del nombre/target. El icono compartido tiene solo tres nombres, no un repertorio general. No se requiere nuevo wrapper. | `icon-tile/icon.component.ts` · `spartan/button/lib/hlm-button.ts` |
| C03 Input | BigsoTextFieldComponent: id/label/value/type, readOnly, required, disabled, hint/error; valueChange/blurred. HlmInput exportado como directiva [hlmInput]. | Input nativo, asociaciones y eventos. | Aspecto Luma y EX03. Elegir/documentar integración Angular Forms. | El wrapper asigna this.value en onInput. No implementa CVA/NG_VALUE_ACCESSOR. La prueba actual espera esa mutación. Corregir contrato y prueba antes de acreditar estado controlado. | `text-field/text-field.component.ts` · `spartan/input/lib/hlm-input.ts` · `form-controls.spec.ts` |
| C04 Field/Label | Label, ayuda y error embebidos en TextField/Select/Checkbox con IDs derivados. No export Field/Label ni carpeta de receta Field. | Asociación for/id y describedBy calculado. | Composición Field Luma sin duplicar etiqueta con wrapper existente. | Contrato público componible, política de IDs únicos y foco al primer error. Un input sin error no basta para acreditar Field. | `text-field/text-field.component.ts` · `select/select.component.ts` · `checkbox/checkbox.component.ts` |
| C05 NativeSelect | BigsoSelectComponent: id/label/options/value/placeholder/required/disabled/hint/error; valueChange/blurred. BigsoSelectOption {value,label,disabled?}. | Select nativo, estado recibido del consumidor y opciones deshabilitadas. | CSS coherente Luma mediante EX04, paleta EX01 y targets EX03. | Integración Forms explícita y pruebas DOM de teclado/placeholder/error. No CVA propio encontrado. | `select/select.component.ts` · `form-controls.spec.ts` |
| C06 Textarea | HlmInput usa selector [hlmInput], aplicable como directiva de estilo. No contrato Textarea público ni wrapper dedicado. | Elemento textarea nativo y composición con el campo. | Receta Luma para área multilinea, EX03. No asumir que h-9 de HlmInput sirve sin adaptación. | Contrato resize, filas/altura, label/help/error, readonly/disabled, Forms y prueba. Existencia de [hlmInput] no acredita Textarea. | `spartan/input/lib/hlm-input.ts` |
| C07 Checkbox | BigsoCheckboxComponent: id/name/value/checked/indeterminate/disabled/hint/error; checkedChange/indeterminateChange/blurred. | Input nativo y semántica mixed/label. | Aspecto Luma, EX01/EX03 y política controlada del mixto. | onChange cambia this.indeterminate. La prueba lo espera. Resolver mutación de input y añadir prueba de consumidor/Forms y teclado. | `checkbox/checkbox.component.ts` · `form-controls.spec.ts` |
| C13 Card | BigsoCardComponent selector article[bigsoCard]; HlmCardImports y alias BigsoMaiaCardImports, con header/content/footer de Helm. | Composición por slots/directivas de Helm y contenido. | Receta Luma, retirar transferencia de radios corporativos sin excepción. | API recomendada neutral de estilo y política para alias Maia existente. No declarar la nueva alias inexistente ni borrar la anterior durante la auditoría. | `card/card.component.ts` · `spartan/card/index.ts` · `spartan/card/lib/hlm-card.ts` |
| C14 Badge | BigsoBadgeComponent solo contenido; HlmBadge variant default/secondary/destructive/outline/ghost/link. | Texto significativo y roles semánticos existentes. | Receta Luma y EX01. | Variantes éxito/advertencia/neutral como correspondencia documentada y pruebas de contraste. No son valores de HlmBadge.variant actuales. | `badge/badge.component.ts` · `spartan/badge/lib/hlm-badge.ts` |
| C17 Dialog/AlertDialog | HlmDialogImports/HlmDialogService públicos con Brain/CDK. BigsoConfirmDialogComponent nativo con open/openChange/confirmed/cancelled, title/message/labels/tone. | Gestión Brain y contrato de confirmación existente con cancelación segura. | Contenido/overlay Luma y EX01/EX03. Elegir la composición recomendada para cada caso sin dos apariencias. | AlertDialog específico no encontrado. Acreditar semántica de confirmación, foco seguro, Escape/retorno y movimiento reducido en Luma. No sustituir silenciosamente el contrato nativo usado por IAM. | `spartan/dialog/index.ts` · `spartan/dialog/lib/hlm-dialog-content.ts` · `confirm-dialog/confirm-dialog.component.ts` · `confirm-dialog/confirm-dialog.component.spec.ts` |
| C19 Dropdown/Menu | No export ni carpeta de receta dropdown/menu. El menú de perfil es otro contrato (dialog no modal), no un Dropdown genérico. | Nada que promover como menú de fila sin validación. | Seleccionar receta oficial compatible de Brain/Helm Luma. | Contrato completo de menú de un nivel, imports, teclado, opción deshabilitada, cierre/retorno. No suponer export upstream. | `profile-menu.component.ts` · `profile-menu.component.html` |
| C24 Breadcrumb | No API pública o receta Breadcrumb encontrada. | Link existente como pieza de composición. | Receta simple Luma si está disponible o composición nav/lista justificada. | Contrato/ejemplo/pruebas aria-current, jerarquía, sin colapso extra. | `link/link.component.ts` |
| C25 Pagination | No API pública o receta Pagination encontrada. En el producto reference-tables hay botones Anterior/Siguiente y pageCount local. | Reglas de extremos como referencia del ejemplo, no como API de UI. | Composición Luma de botones y región etiquetada. | Contrato controlado actual/total/eventos y total cero. No copiar el cómputo Math.max(1,...) como definición de colección vacía. | `data-display/table.component.ts` |
| C26 Table | HlmTableImports públicos. BigsoTableColumn {key,label,numeric?}, BigsoTableRow {id,cells,action?}; inputs caption/columns/rows/emptyMessage/selectionId/actions, selectedIds model y rowAction output. | HTML table, caption, scope=col y scroll local etiquetado. | Receta Luma y geometría de contenedor; conservar EX03. | Orden y aria-sort no expuestos. Plantillas de celda/acciones limitadas a texto/número y una acción. Definir lo mínimo necesario para B05 sin añadir virtualización/selección masiva. | `data-display/table.component.ts` · `spartan/table/index.ts` |
| C27 Alert | BigsoNoticeComponent(tone info/success/warning/error) proyecta contenido, error role alert/assertive, otros status/polite. | Severidad y canal de anuncio existente. | Aspecto Luma y paleta EX01. | Contrato de título/acción por composición, prueba de anuncio y evitar anuncios redundantes de contenido inicial. No hay receta Alert exportada. | `notice/notice.component.ts` · `presentational-contracts.spec.ts` |
| C29 Skeleton | HlmSkeleton [hlmSkeleton]/hlm-skeleton existe en fuente, motion-safe:animate-pulse. No exportado desde public-api.ts. | Bloque no interactivo y animación limitada por preferencia. | Forma Luma y tamaños de filas/tarjeta de la composición. | Decidir export público/receta, semántica decorativa y reserva de espacio. Existencia interna no permite importarlo desde @bigso/ui. | `spartan/skeleton/lib/hlm-skeleton.ts` |
| C31 Sidebar primitives | HlmSidebarImports/Service/config existen internamente. No export de sidebar en raíz. BigsoSidebarComponent antiguo y BigsoAdminLayoutComponent sí son públicos. | Brain, slots y navegación semántica como base. | Recetas Luma y EX01/EX03/EX05. | Contrato de primitivas públicas o receta interna de composición documentada. Breakpoint interno default 768px, no 1024px. Targets y atajos requieren revalidación. | `spartan/sidebar/index.ts` · `spartan/sidebar/lib/hlm-sidebar.token.ts` · `sidebar/sidebar.component.ts` · `admin-layout/admin-layout.component.ts` |
| C35 Link | BigsoLinkComponent: href/variant/shape/target/rel/ariaLabel/compact/download; Router para rutas internas y navegación nativa para otros destinos. | Política de clic modificado, download, fragmento y rel por defecto _blank. | Eliminar geometría heredada que no corresponda a Luma, conservar semántica. | Anuncio de nueva pestaña no automático. Delimitar variantes P0 y probar fragmentos/nueva pestaña sin inventar API adicional. | `link/link.component.ts` · `link/link.component.spec.ts` |

### Bloques

| ID | API real / estado observado | Conservar | Adaptar a Luma | Falta | Fuentes |
|---|---|---|---|---|---|
| B01 AppSidebar | BigsoSidebarComponent antiguo recibe contexto e items. BigsoAdminLayoutComponent.navigation usa grupos con collapsible/expanded y enlaces route/icon/exact. | Datos suministrados, grupos y RouterLink/aria-current. | Reutilizar composición administrativa Luma, sin crear tercer sidebar. | Separación B01 dentro de shell o receta pública documentada, estado/control de colapso y prueba 1024. Sidebar antiguo no tiene mismo contrato. | `sidebar/sidebar.component.ts` · `admin-layout/admin-layout.component.ts` |
| B02 GlobalHeader | AdminLayout proyecta [bigsoAdminHeader], contiene trigger. BigsoSiteHeaderComponent(config) es cabecera de sitio/marketing. | Slot de acciones y perfil existente. | Header del shell Luma, EX02/EX03. | Contrato de bloque por composición y responsive de acciones. No reutilizar SiteHeader como si ya fuese GlobalHeader de app. | `admin-layout/admin-layout.component.ts` · `site-header/site-header.component.ts` |
| B03 PageHeader | Headers h1/acciones definidos en páginas del piloto. No export PageHeader. | HTML semántico y composición de acciones. | Receta compartida de encabezado, EX02/EX03. | Contrato título/descripción/breadcrumb/acciones y ejemplos wrap móvil. | `admin-layout/admin-layout.component.ts` |
| B04 FilterToolbar | Búsqueda/filtro locales de pantallas. No bloque exportado. | Estado de filtro propiedad del consumidor. | Controles Luma con C03/C05 y acción explícita buscar/limpiar. | Evento tipado, contador, estado activo y búsqueda por submit. Ejemplos actuales filtran al cambiar input, no satisfacen ese contrato. | `data-display/table.component.ts` |
| B05 DataTable | BigsoTableComponent muestra filas suministradas. No inputs page/total/sort/loading ni eventos respectivos. | Render y datos externos de C26. | Componer Table/Pagination/estados Luma. | Contrato controlado no seleccionable, orden, filtrado y total completo. La paginación de referencia-tables vive en producto, no en UI. | `data-display/table.component.ts` |
| B06 EmptyState | BigsoEmptyStateComponent div[bigsoEmptyState], solo proyección de contenido y CSS. | Contenido proyectable y superficie semántica. | Luma en superficies y espaciado. | Distinguir sin registros/sin resultados y acción suministrada. API de bloque aún no existe. | `empty-state/empty-state.component.ts` · `empty-state/empty-state.component.css` |
| B07 ErrorState | BigsoNoticeComponent puede anunciar error, no existe ErrorState exportado. | Notice/Alert como pieza. | Composición Luma con mensaje y reintentar. | Estado y evento retry/slot, retorno de foco y ejemplo de recuperación. Sin servicios ni exposición de datos técnicos. | `notice/notice.component.ts` |
| B08 LoadingState | Spinner público y Skeleton interno, sin bloque LoadingState. | Indicadores existentes como piezas. | Composición Luma y EX03. | Región aria-busy, skeleton de tabla, mensaje y layout reservado. No exponer controles falsos enfocables. | `spartan/spinner/index.ts` · `spartan/skeleton/lib/hlm-skeleton.ts` |

### Layouts

| ID | API real / estado observado | Conservar | Adaptar a Luma | Falta | Fuentes |
|---|---|---|---|---|---|
| L01 Application Shell | BigsoAdminLayoutComponent: navigation/navigationLabel/sheetTitle/contentIncludesMain, mobileNavigation; slots bigsoAdminBrand/Header/Footer y contenido; provider compactSidebar. | Proyección, Router del host, posibilidad de único main y menú de perfil separado. | Base Luma y configuración coherente con C31/B01/B02. | 1024px en vez del default 768, control público de colapso si necesario, pruebas scroll/landmarks/overlay. API actual compact es provider, no input collapsed. | `admin-layout/admin-layout.component.ts` · `spartan/sidebar/lib/hlm-sidebar.token.ts` |
| L03 Collection/CRUD | No layout compartido exportado. Plantilla admin del piloto y tablas/productos son ejemplos históricos. | Separación de estado de producto y piezas presentacionales. | Composición Luma de B03–B08/C17. | CRUD de clientes exacto de P0, 18 registros, cinco filas, guardar/cancelar/eliminar y página válida tras borrar. No confundir tabla con CRUD acreditado. | `data-display/table.component.ts` |

## Convenios espaciales — ocho revisados individualmente

No se exige API Angular ni se propone añadirla. Existen utilidades Tailwind en composiciones actuales, pero no fichas normativas por ID.

| ID | Conservar | Adaptar | Falta |
|---|---|---|---|
| LP01 Stack | Grids/flex verticales existentes | Gaps por tokens y estilo Luma en las piezas | Ficha, ejemplo DOM/lectura y vínculos al CRUD |
| LP02 Split | Regiones flexibles del shell | min-width y stack según espacio | Ejemplo con contenido largo y móvil |
| LP03 Grid | grid y min-w-0 del admin layout | Columnas del CRUD con tokens | Ficha y comprobación de overflow |
| LP04 Gallery | Convención auto-fit como definición | No fuerza gallery en L03 | Ejemplo documental, sin pantalla nueva |
| LP05 Center | Contenedor centrado max-w del shell | Ancho del contenido bajo contrato Luma | Ficha de centrado sin pérdida de scroll |
| LP06 Cluster | flex-wrap de acciones del header | Gaps corporativos aplicables | Ejemplo con etiquetas largas y targets |
| LP07 Container | p-4/md:p-6 y max-w-screen-2xl actuales | Confirmar relación con Luma, sin adoptarlos como autoridad | Ficha full/constrained y prueba de viewport |
| LP08 Level | Distribución entre título/acciones | Wrap y orden DOM | Ejemplo documental y relación B03 |

## Patrones — doce revisados individualmente

Hay reglas parciales en catálogo, ADRs y ejemplos. No existe directorio de fichas `docs/patterns` del P0 ni trazabilidad completa ficha→ejemplo→prueba.

| ID | Evidencia que conservar | Adaptar | Falta |
|---|---|---|---|
| P01 Navigation | RouterLink/aria-current, Link y menú de perfil | C31/B01/L01 Luma | Ficha navegación global/local, colapso, foco y landmarks |
| P02 Filtering | reference-tables filtra dataset antes de paginar | Estado explícito en B04/B05 | Limpiar, estado todos/activo/inactivo, reinicio de página y cero resultados |
| P03 Search | Búsqueda local por texto en tablas | Submit explícito acordado para P0 | Contrato scope nombre/correo y prueba de submit/clear |
| P04 CRUD | Formularios y acciones de ejemplos históricos | L03 y diálogos Luma | Flujo de clientes completo, identidad estable y cancelación sin mutación |
| P05 Forms | Etiquetas/hints/errores y eventos nativos | Luma y Forms documentado | Resolver mutaciones, validación después de interacción y foco a primer error |
| P07 Confirmation | ConfirmDialog con cancelar inicial y eventos | Dialog Luma preservando comportamiento | Consecuencia específica del cliente, seguro inicial y pruebas de retorno |
| P08 Feedback | Notice y EmptyState | C27/B06–B08 Luma | Distinguir estados, retry reproducible y anuncios no duplicados |
| P10 Responsive | Reglas del shell y capturas históricas | Breakpoint 1024 y recetas Luma | 375/768/1024/1440, límites, tabla scroll local y labels largos |
| P13 Data presentation | Tabla semántica y placeholders por ausencia | Orden y presentación en B05 | aria-sort y pruebas de cero/ausencia. Sin introducir fechas/divisas innecesarias al cliente |
| P14 Accessibility | Pruebas de contratos/teclado históricas | Excepciones EX03 en Luma | axe y revisión manual/lector P0 con evidencia actual |
| P15 Overlays | Brain/CDK y modal nativo existentes | Recetas Luma con roles por propósito | Política Dialog/Menu/overlay móvil, foco, Escape, retorno y scroll |
| P16 Theming | Alias de colores, tokens y roles sidebar | Retirar remapeo geométrico no autorizado y aplicar Luma | Ficha de precedencia, overlays y pruebas claro/oscuro Luma |

## Distribución, catálogo y ejemplo

| Elemento | Conservar | Adaptar | Falta |
|---|---|---|---|
| Biblioteca | Entrada pública real, build ng-packagr, aviso MIT | APIs solapadas y selección Luma | Inventario por ID de API recomendada, pruebas de consumidor y CSS final |
| Catálogo ejecutable | Demostraciones del piloto como referencia histórica | Ubicación futura en repositorio UI según ADR-0033 | Aplicación dev separada, no empaquetada, herramienta a elegir con evidencia |
| Ejemplo/plantilla | templates/admin actual y sus puntos de personalización como antecedente | Shell + CRUD exacto en repo UI | No está construido el nuevo ejemplo de clientes ni migrada la plantilla |
| Catálogo generado | Markdown actual | Relación ID→API real/receta→docs→ejemplo→tests | Generador/JSON de catálogo. Este manifiesto de auditoría no lo sustituye |
| Skill y runbook | Prompt/skill corporativos y guías actuales | Referencias a contratos locales, layout antes de controles | Skill bigso-ui ejecutable/procedimiento del corte y ensayo reproducible |
| Piloto | Perfil, auth y composición de producto | Adopción acotada posterior | Regresión vigente de superficie afectada, no sustituirla por mocks de referencia |
| Consumidor independiente | Evidencia histórica de plantilla/paquetes | Nuevo par Luma UI/tokens y CRUD | Instalación limpia sin legacy-peer-deps, AOT, CSS y personalización básica |

## Hallazgos que condicionan la implementación

1. No comenzar migración masiva por páginas. Priorizar C01/C03/C04/C05/C17/C31 y contratos de B01/B02/L01, luego tabla/filtros/estados y L03.
2. C19, C24 y C25 carecen de receta/API compartida encontrada. C06 y C04 tienen piezas parciales. C29/C31 son internas. Definir API real tras cotejar Helm de la versión instalada.
3. Coexisten wrappers propios y Helm públicos. Elegir una API recomendada y plan de compatibilidad por ID. No borrar ni renombrar exports durante la auditoría.
4. Forms y mutación de inputs, breakpoint 768/1024 y geometría remapeada son brechas funcionales/contractuales, no ajustes cosméticos.
5. La prueba form-controls que afirma no poseer el modelo espera que el propio value cambie. Esa prueba no demuestra el requisito de no mutar entradas.
6. La matriz de compatibilidad contiene párrafos históricos que se llaman “vigente/actual” para artefactos distintos. Antes del próximo consumidor debe existir una fila inequívoca con tarball/SRI y versiones exactas. No alterar registros históricos silenciosamente.
7. Las capturas y tests Maia no cierran nada de Luma. Esta auditoría enumera el trabajo, no acredita sus resultados.

## Límite de este paso

Auditoría estática y distribución documentadas. Sin instalaciones, builds, nuevos tests, cambios de API, movimiento de fuentes ni implementación. G1 conserva pendiente el ensayo técnico Luma, dependencias/licencias de nuevas recetas y elección concreta de herramienta del catálogo. Esos trabajos se ejecutan posteriormente dentro del alcance, no se presumen completados por este informe.
