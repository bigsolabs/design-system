# Bigso UI — Especificación maestra

**Versión:** 0.1.0 (propuesta para aprobación)  
**Fecha:** diciembre de 2026  
**Autoridad superior:** Bigso Corporate Design System v2.3  
**Ámbito:** arquitectura, catálogo, composición, implementación y consumo por agentes.

## 1. Propósito y alcance

Bigso UI materializa el contrato corporativo en una biblioteca Angular reutilizable. Debe reducir decisiones repetidas de interfaz, mejorar consistencia y permitir a agentes implementar aplicaciones con instrucciones funcionales. No reemplaza el design system corporativo, no impone la marca corporativa a productos hijos y no contiene lógica de negocio, autorización, llamadas HTTP ni almacenamiento de datos de producto.

Esta especificación distingue **EXISTENTE** (reglas visibles en el HTML v2.3 aportado), **PROPUESTO** (decisiones nuevas pendientes de aprobación) y **PENDIENTE** (verificación técnica o normativa). Los elementos del catálogo son objetivos, no código ya disponible. MUST significa obligatorio tras aprobación, SHOULD recomendado y MAY opcional. P0 = MVP vertical; P1 = ampliación; P2 = demanda justificada.

## 2. Autoridad y referencias

| Fuente | Rol | Uso |
|---|---|---|
| Bigso Corporate Design System v2.3 | Normativo | Identidad, fundamentos y reglas existentes |
| Spartan | Implementación | Brain, Helm, CLI, documentación y skills |
| PatternFly | Estructura | Primitivas, página, navegación, maestro-detalle |
| Carbon | UX | Formularios, filtrado, navegación, estados, interacción |
| TailAdmin | Composición principal | Densidad, agrupación, jerarquía y páginas administrativas |
| shadcn/ui | Composición modular | Sidebars, shells, autenticación, dashboard |
| Preline | Composición complementaria | Formularios, settings, marketing y variaciones |

Orden de autoridad: contrato corporativo aplicable → contrato de producto compatible → especificaciones aprobadas Bigso UI → documentación de implementación → referencias externas. Las referencias externas no prevalecen sobre Bigso. Para cada elemento se registrará fuente, versión o commit, fecha de consulta, licencia, decisión de adaptación y responsable. No incorporar paquetes de PatternFly, Carbon, React/shadcn, TailAdmin o Preline como dependencias de ejecución por defecto. No copiar recursos premium ni código sin licencia compatible; una demo pública no constituye autorización de reutilización. Conservar avisos legales de código incorporado.

## 3. Fundamentos existentes (EXISTENTE)

El HTML v2.3 de 29 noviembre 2026 muestra Angular 22.3.0 en la web de documentación; no demuestra la versión de los demás productos. El contrato YAML es declarado fuente legible por máquina, Markdown amplía la especificación y CSS se genera desde YAML. Existen enlaces a prompt, skill y changelog. No se crea una segunda paleta canónica.

| Rol | Valor visible en v2.3 |
|---|---|
| Acción y logo (roles distintos) | hsl(243.4 75.4% 58.6%) / #4F46E5 |
| Hover | hsl(244.5 57.9% 50.6%) |
| Acción suave | hsl(225.9 100% 96.7%) |
| Texto principal | hsl(222.2 47.4% 11.2%) |
| Texto secundario | hsl(215.3 19.3% 34.5%) |
| Fondo / superficie secundaria | blanco / hsl(210 40% 98%) |
| Borde | hsl(214.3 31.8% 91.4%) |
| Éxito / aviso / error | hsl(160.1 84.1% 39.4%) / hsl(37.7 92.1% 50.2%) / hsl(349.7 89.2% 60.2%) |
| Dark primary / canvas | hsl(234.5 89.5% 73.9%) / hsl(228.6 84% 4.9%) |

Inter; JetBrains Mono para código. Tipografía display 48/700, h1 36/700, h2 30/600, h3 24/600, h4 20/600, body 16, body-sm 14, caption 12. Base 4 px; escalas y breakpoints existentes (640/768/1024/1280/1536). Radios 4/6/8/12/16/full. Heroicons SVG currentColor, outline por defecto. Motion 75/150/200/300 ms y reduced motion. WCAG 2.1 AA; hit targets 44×44 y separación 8 px. Tema manual > sistema > light, localStorage `bigso-theme`, clase única en html, cambio instantáneo. Componentes corporativos: button sm/md/lg 32/40/48 px visuales; input 40 px, radio 6 px; card 24 px padding, radio 8 px; select y fecha nativos por defecto. Mantener área interactiva ≥44 sin solapamientos; no reducirla por densidad.

Los productos hijos heredan Inter, escala base 4, breakpoints, targets, AA y reduced motion; pueden definir paleta, radios, sombras y tokens propios. El tema corporativo aplica a marketing, SSO, administración y documentación, no automáticamente a Ordamy.

**Pendientes de reconciliación:** verificar contraste real de texto blanco sobre error y tokens de estados, corregir la expresión de umbral de texto grande del HTML (WCAG usa 18 pt normal / 14 pt bold, aproximadamente 24 / 18.67 CSS px), conciliar alturas visuales con hit areas, revisar divergencias entre ejemplos Tailwind y roles semánticos, y la nota de versión 2.2 en una página v2.3. No alterar unilateralmente el contrato: registrar hallazgos y aprobar correcciones.

## 4. Arquitectura y reglas de dependencia (PROPUESTO)

Foundations → Components → Blocks → Layouts; Patterns gobiernan transversalmente. Un layout puede proyectar contenido de aplicación, nunca importarlo. Un bloque puede usar otros bloques menores si no crea ciclos. Componentes no importan bloques ni layouts. Themes proporcionan variables semánticas; no contienen lógica de negocio. Aplicaciones pueden componer elementos públicos; no importar internals.

- Foundations: tokens, temas, iconografía, utilidades, tipografía.
- Components: elementos con API atómica (incluye primitivas compuestas como Dialog y Sidebar base).
- Blocks: agrupaciones con responsabilidad funcional, sin datos reales ni dependencias de servicios.
- Layouts: regiones y reglas espaciales; distinguen primitivas CSS y shells/páginas.
- Patterns: documentación normativa, selección, comportamiento, excepciones, ejemplos y pruebas.

### 4.1 Distribución

Propuesta: `@bigso/design-tokens` y `@bigso/ui` con puntos de entrada secundarios por categoría o elemento cuando aporten valor. Temas como exports CSS. Angular standalone; Spartan Brain como dependencia versionada y Helm generado y mantenido en repo central; Tailwind v4 con adaptador de tokens. No renombrar ni envolver toda API automáticamente: conservar composición compatible donde sea útil, exponer únicamente una API aprobada y documentar límites. Usar HTML nativo donde contrato lo exige. Verificar compatibilidad de Angular, TypeScript, CDK, Brain, Tailwind y SSR antes de fijar versiones. Probar paquete en workspace independiente, CSS de producción (incluyendo detección de clases en paquete o CSS precompilado), tree shaking, fuentes, overlays y tema. Registro npm privado propuesto; Nx y pnpm opcionales, no requisitos.

```text
bigso-design-system/
  contracts/       # conservar nombres y fuentes existentes
  packages/tokens/ # artefactos generados, no editar dist
  packages/ui/src/{components,blocks,layouts}/
  themes/{corporate,spartan-adapter}/
  docs/{foundations,components,blocks,layouts,patterns,references}/
  apps/{storybook,playground}/
  skills/{bigso-design,bigso-ui}/
  scripts/         # generación, validación, catálogo
  tests/           # integración, visual, accesibilidad, agentes
  AGENTS.md
```

### 4.2 Contratos por elemento

Todo elemento debe tener ID estable, nombre, categoría, estado (proposed/experimental/stable/deprecated), prioridad, propósito, cuándo usar/no usar, anatomía (regiones obligatorias y opcionales), variantes, API/slots/eventos, dependencias, tokens, estados, responsive, accesibilidad, interacción, referencias y licencia, ejemplos positivos/negativos, pruebas y versión. El catálogo generado vincula ID → import real → docs → story → pruebas. No anunciar APIs inexistentes. Un elemento experimental no se usa en producción sin aprobación.

## 5. Catálogo de componentes (PROPUESTO)

Las variantes y detalles normativos existentes prevalecen. B = Brain/Helm cuando exista; H = Helm o CSS; N = HTML nativo; C = composición/integración a verificar. No presupone que cada nombre sea un export upstream.

| ID | Elemento | Estrategia | Prioridad | Requisito distintivo |
|---|---|---|---|---|
| C01 | Button | H | P0 | primary/secondary/ghost/destructive; sm/md/lg; loading y disabled |
| C02 | IconButton | H | P0 | nombre accesible, hit area |
| C03 | Input | H/N | P0 | label, focus, error, readonly |
| C04 | Label/Field | H | P0 | ayuda y error asociados, IDs únicos |
| C05 | NativeSelect | N | P0 | opciones finitas, label |
| C06 | Textarea | N/H | P1 | resize y límites comunicados |
| C07 | Checkbox | B/N | P1 | mixto, label, Space |
| C08 | RadioGroup | B/N | P1 | fieldset/legend o semántica equivalente, flechas |
| C09 | Switch | B | P1 | ajuste inmediato, estado anunciado |
| C10 | NativeDate | N | P1 | YYYY-MM-DD, locale, min/max |
| C11 | Combobox | B | P1 | búsqueda/selección, teclado, sin resultados |
| C12 | CustomDatePicker | B | P2 | caso justificado, calendario accesible |
| C13 | Card | H | P0 | superficie, header/body/footer opcionales |
| C14 | Badge | H | P0 | semántica y contraste, no solo color |
| C15 | Avatar | B/H | P1 | fallback y nombre si corresponde |
| C16 | Separator | H | P1 | decorativo o semántico según contexto |
| C17 | Dialog/AlertDialog | B | P0 | foco, Escape, retorno, título |
| C18 | Sheet/Drawer | B | P1 | modal/no modal explícito, scroll |
| C19 | Dropdown/Menu | B | P0 | teclado, foco, acciones deshabilitadas |
| C20 | Popover | B | P1 | cierre y foco según tipo |
| C21 | Tooltip | B | P1 | foco y hover, no información imprescindible |
| C22 | Tabs | B | P1 | selección, panel asociado, flechas |
| C23 | Accordion | B | P1 | múltiples abiertos, aria-expanded |
| C24 | Breadcrumb | H | P0 | nav, aria-current |
| C25 | Pagination | H/B | P0 | total, actual, anterior/siguiente |
| C26 | Table | H | P0 | HTML semántico, headers, sort anunciado |
| C27 | Alert | H | P0 | severidad y acción |
| C28 | Toast | C | P1 | live region, duración, no único canal crítico |
| C29 | Skeleton | H | P0 | reduced motion, no foco |
| C30 | Spinner/Progress | H/B | P1 | estado accesible, porcentaje si conocido |
| C31 | Sidebar primitives | B | P0 | contenedor, trigger, grupos, colapso |
| C32 | FileUpload | C | P2 | tipos/límites definidos por consumidor |
| C33 | Chart | C | P2 | alternativa textual y datos accesibles |
| C34 | Command/Search | B | P2 | navegación y búsqueda avanzada |

### 5.1 Reglas comunes

Formularios compatibles con Angular Forms según necesidad y sin mutar inputs. Estados: default, hover, focus-visible, active, disabled; loading/error/readonly/selected solo si aplican. Una acción loading impide duplicados y conserva nombre accesible. Los controles con error relacionan mensaje mediante aria-describedby. No usar tabindex positivo, ni sustituir botones/enlaces por divs clicables. Las acciones destructivas no dependen únicamente de color. Cualquier composición de Dialog conserva gestión de foco y nombre accesible. Los tamaños y variantes deben mapear a tokens, no números arbitrarios.

## 6. Catálogo de bloques (PROPUESTO)

Los bloques reciben datos y emiten intenciones; el consumidor decide navegación, permisos, efectos y persistencia. Variantes limitadas y documentadas; no crear un bloque por pantalla.

| ID | Bloque / prioridad | Anatomía y variantes | Comportamiento / aceptación particular |
|---|---|---|---|
| B01 | AppSidebar P0 | marca, grupos, items, footer opcional; expanded/collapsed/overlay | activo por ruta suministrada, grupos expandibles, nombre accesible en icon-only, nav y lista; no lógica de permisos |
| B02 | GlobalHeader P0 | trigger, contexto, acciones globales, cuenta; minimal/full | acciones se adaptan a espacio, no ocultar acceso esencial |
| B03 | PageHeader P0 | breadcrumb opcional, título, descripción, acciones | un CTA primario, título h1, acciones envuelven en móvil |
| B04 | FilterToolbar P0 | búsqueda, filtros, contador opcional, clear | emite estado tipado, conserva filtros activos, ofrece limpiar |
| B05 | DataTable P0 | C26 + estados + C25; selectable/non-selectable | sort/filter/page controlados; modo local o remoto explícito, nunca filtrar solo página como si fuese dataset |
| B06 | EmptyState P0 | título, descripción, acción opcional según permisos | distinguir sin datos y sin resultados; acción viable |
| B07 | ErrorState P0 | explicación, acción/retry, detalle opcional | no exponer secretos; recuperar foco cuando aplique |
| B08 | LoadingState P0 | skeleton o indicador, mensaje opcional | no saltos grandes; aria-busy en región afectada |
| B09 | UserMenu P1 | identidad, opciones de cuenta, logout | emite acción; teclado y nombre accesible |
| B10 | WorkspaceSwitcher P1 | contexto actual, opciones, búsqueda opcional | no ejecuta cambio de tenant por sí mismo |
| B11 | SectionHeader P1 | título, descripción, acciones | jerarquía semántica, no h1 múltiple |
| B12 | MetricCard P1 | nombre, valor, unidad, periodo, tendencia opcional | tendencia con texto, diferencia entre cero y ausencia |
| B13 | FormSection P1 | encabezado, campos, ayuda | orden lógico y etiquetas visibles |
| B14 | FormActions P1 | cancelar, guardar, estado opcional | submit nativo, prevención duplicado, foco al error |
| B15 | BulkActionBar P1 | cantidad seleccionada, acciones, limpiar | explicita ámbito de selección y efecto |
| B16 | EntityHeader P1 | nombre, metadata, estado, acciones | datos proyectables; no entidad concreta |
| B17 | EntityCard P1 | título, resumen, metadata, acciones | área clicable sin nested interactive conflict |
| B18 | ActivityTimeline P2 | eventos, fecha, actor, detalle | orden y zona horaria explícitos |
| B19 | SearchBar P1 | entrada, limpiar, scope opcional | búsqueda inmediata o submit explícito |
| B20 | AuthForm P1 | título, campos, acciones, ayuda | sin lógica SSO; autofill y errores accesibles |
| B21 | NotificationPanel P2 | lista, estados, acciones | no marcar leído sin intención definida |
| B22 | CorporateNavbar/Footer P1 | marca, enlaces, responsive, columnas | contrato corporativo actual, distinto del header de app |
| B23 | ConfirmationContent P1 | título, consecuencia, acciones | nombrar objeto y efecto; confirmación proporcional |

Referencia principal de composición: TailAdmin Free; alternativas modulares shadcn y Preline libre. Estructura B01–B05: PatternFly; reglas de interacción: Carbon. Registrar referencia específica por bloque al implementarlo.

## 7. Catálogo de layouts (PROPUESTO)

### 7.1 Primitivas espaciales

No requieren componentes Angular salvo necesidad real. Implementar como utilidades/convenios Tailwind y documentar ejemplos. Inspiración PatternFly, sin copiar sus escalas de tokens.

| ID | Primitiva | Contrato |
|---|---|---|
| LP01 Stack | Flujo vertical con gap tokenizado; orden DOM = lectura |
| LP02 Split | Dos regiones, una flexible, otra de ancho natural o acotado; stack al no caber |
| LP03 Grid | Columnas explícitas responsive; minmax(0,1fr) cuando corresponda |
| LP04 Gallery | Auto-fit de tarjetas con mínimo contextual y wrap |
| LP05 Center | Centrado de región con ancho máximo y padding |
| LP06 Cluster | Grupo inline flexible con wrap y gap |
| LP07 Container | Ancho y padding de página; full o constrained |
| LP08 Level | Distribución horizontal de elementos; wrap al no caber |

### 7.2 Layouts de aplicación

Wireframes lógicos (no diseños finales). Los bloques son slots reutilizables; las páginas de ejemplo no forman parte de la API de negocio. Un único main, orden de foco coherente, contenido principal accesible, scroll explícito. Los breakpoints de contrato se conservan; variantes concretas son nuevas propuestas.

| ID / prioridad | Layout | Anatomía | Responsive / reglas |
|---|---|---|---|
| L01 P0 | Application Shell | GlobalHeader + Sidebar + main; footer opcional | sidebar expandido ≥1024; overlay <1024 inicialmente; colapso manual escritorio; restaurar foco |
| L02 P1 | Dashboard | PageHeader + metric grid + charts + detail/table | 1/2/3-4 columnas según espacio; gráficos no desbordan; métricas con periodo |
| L03 P0 | Collection/CRUD | PageHeader + FilterToolbar + list/table/gallery + pagination | filtros envuelven o drawer; tabla scroll local si indispensable; estados separados |
| L04 P1 | Entity Detail | EntityHeader + tabs opcionales + primary content + aside opcional | aside pasa debajo; acciones y estado visibles |
| L05 P1 | Master–Detail | primary list + detail pane | split escritorio, navegación a detalle móvil; preservar selección y retorno |
| L06 P1 | Settings | local navigation + sections + FormActions | menú local plegable móvil; guardar por sección o global, no ambos ambiguos |
| L07 P1 | Authentication | marca + form + ayuda + panel visual opcional | una columna móvil; panel secundario nunca indispensable |
| L08 P2 | Wizard | step indicator + step content + back/next | conservar datos y foco al cambiar paso; validación local; revisión final cuando aplique |
| L09 P2 | Workspace | toolbar + canvas + inspector opcional | inspector drawer en espacios estrechos; gestionar scroll y teclado |
| L10 P2 | Documentation | global nav + local nav + article + TOC opcional | navegación local móvil; ancho de lectura, anchors y skip link |
| L11 P2 | Marketing | corporate navbar + sections + footer | secciones responsive y CTA coherente; no shell administrativo |

### 7.3 Ficha completa de L01 Application Shell

**Propósito:** marco persistente de aplicaciones autenticadas. No usar para login, landing ni flujo inmersivo que no requiera navegación global. Referencias: PatternFly Page, Carbon Global Header/UI Shell, TailAdmin Free y shadcn sidebar.

```text
+----------------------- global header -----------------------+
| sidebar              | main                                |
| brand / workspace    |   breadcrumb (opcional)             |
| nav groups           |   page header (proyectado)           |
| nav items            |   router outlet / page content       |
| optional footer      |                                     |
+----------------------+-------------------------------------+
```

Variantes propuestas: standard, collapsed, mobile-overlay. Inset/floating solo tras caso validado. Header 64 px (referencia corporativa); sidebar 256 px expandido y 64 px colapsado como valores iniciales por aprobar; content padding 16 móvil/24 escritorio; header y sidebar persistentes en escritorio, main con scroll primario, sidebar con scroll propio únicamente si excede altura. Evitar doble scroll de página y contenido. En móvil, overlay modal con foco contenido, Escape, click fuera cuando no destruya trabajo, retorno al trigger. La barra superior permanece accesible. En escritorio sidebar no modal; colapso no cambia ruta. Navegación por links, aria-current=page; no usar role=menu para navegación ordinaria. Estado de colapso de shell puede persistirse por aplicación, no mezclarse con preferencia de tema.

API conceptual (no compilada): entradas navigation, currentRoute, collapsed, context; salidas collapsedChange, navigate, contextAction; slots header-actions, sidebar-footer, main. Preferir router link y content projection donde sea apropiado. No incluir router concreto en biblioteca si puede delegarse al consumidor. IDs de landmarks únicos.

Aceptación específica: a 375/768/1024/1440 px acceso a todas las rutas; sin scroll horizontal de página; colapso conserva nombres accesibles; Escape cierra overlay y devuelve foco; scroll del main no oculta navegación; light/dark; targets 44 y reduced motion; prueba con ruta de ejemplo y teclado.

### 7.4 Ficha de L03 Collection / CRUD

```text
PageHeader: title + description + create
FilterToolbar: search + filters + clear + count
[BulkActionBar cuando haya selección]
DataTable o Gallery / Loading / Empty / Error
Pagination (si procede)
```

El layout organiza regiones, no consulta datos. B05 recibe filas, total, estado de carga y configuración; emite cambios de página, orden, filtro y selección. El consumidor implementa consulta y autorización. Al cambiar filtro se reinicia página según contrato; en remoto se controla respuesta obsoleta/cancelación en consumidor. Selección masiva declara página actual o todos los resultados, nunca implícita. Acciones fila no disparan navegación de fila accidentalmente. Sin resultados ofrece limpiar filtros; sin registros puede ofrecer crear; error permite reintentar; paginación conserva contexto. Móvil: toolbar wrap o panel, tabla dentro de región scrollable con etiqueta si necesaria; ofrecer alternativa de lista cuando la tarea lo requiera. No convertir arbitrariamente tablas a tarjetas si se pierde comparación de columnas.

### 7.5 Ficha de B01 Sidebar y B03 PageHeader

Sidebar: región nav con grupos etiquetados y enlaces; marca/contexto opcional; activo, hover, focus, disabled según caso; grupos plegables con botones y aria-expanded. Colapsado conserva etiqueta accesible y tooltip auxiliar, no depende de hover para navegación. En móvil su comportamiento modal pertenece a L01. PageHeader: breadcrumb opcional, h1 único, descripción, acciones primaria/secundaria; acciones nunca bloquean el título; wrap en móvil, overflow solo para acciones no esenciales; un CTA primario por sección según contrato. Ambos usan datos/slots genéricos y no servicios de aplicación.

## 8. Catálogo de patterns (PROPUESTO)

| ID | Patrón | Regla de decisión y comportamiento |
|---|---|---|
| P01 | Navigation | Global para módulos, local para subáreas; breadcrumbs para jerarquía, no duplicar tabs y nav sin necesidad |
| P02 | Filtering | Mostrar filtros activos, limpiar y distinguir cero resultados; remoto/local explícito |
| P03 | Search | Scope visible, etiqueta, teclado, resultado y estado; debounce cuando corresponda |
| P04 | CRUD | Listado→detalle/edición; modal solo tareas acotadas, página para procesos largos |
| P05 | Forms | Etiquetas, agrupación lógica, ayuda y error inline; validación sin culpar; orden DOM |
| P06 | Bulk actions | Cantidad y ámbito de selección; acciones válidas; confirmación proporcional |
| P07 | Confirmation | Consecuencia específica, cancelar disponible, foco inicial seguro para irreversibles |
| P08 | Feedback | Loading, empty, error y success diferenciados; retry; toast no único canal crítico |
| P09 | Progressive disclosure | Mostrar lo esencial; revelar complejidad sin perder discoverability |
| P10 | Responsive | Priorizar tarea, no solo ocultar elementos; adaptación por breakpoint y espacio |
| P11 | Permissions | UI refleja capacidades; backend autoriza siempre; no revelar datos restringidos |
| P12 | Unsaved changes | Advertir salida si hay cambios reales; guardar/descartar/cancelar; no avisos redundantes |
| P13 | Data presentation | Formato locale, unidad, zona horaria; cero ≠ ausencia; encabezados semánticos |
| P14 | Accessibility | Teclado, foco, contraste, nombres accesibles, reduced motion; probar con contenido real |
| P15 | Overlays | Modal para interrupción justificada; drawer para contexto; popover para acciones breves |
| P16 | Theming | Roles semánticos; preferencia manual sobre sistema; overlay hereda tema |
| P17 | Density | Compacto solo si tarea lo exige, sin incumplir targets; no inventar escala |
| P18 | Internationalization | Texto traducible, formatos locales, expansión de etiquetas; sin concatenaciones frágiles |

Cada pattern debe tener ejemplos y contraejemplos, componentes/bloques/layouts relacionados, excepciones y pruebas. Carbon y PatternFly son referencias, no adopción automática de toda su normativa.

## 9. Documentación y agentes IA

Conservar `bigso-design` y prompt existentes. Añadir `bigso-ui` como skill de implementación, catálogo generado JSON y `AGENTS.md`. Storybook con stories por variante y estado, ejemplos de composición, props, eventos, slots, do/don't, responsive y tema. No duplicar documentación normativa en skills: enlazar versión local del contrato. Spartan skill/MCP principalmente en repo UI; producto consulta Bigso primero. No MCP propio en MVP.

### Flujo obligatorio de agente

1. Identificar producto, tema, tarea y contrato aplicable.
2. Consultar catálogo, elegir layout y patterns, luego blocks y components existentes.
3. Verificar API real, imports y versión instalada; nunca inventar exports.
4. Componer funcionalidad de negocio en producto; no modificar paquete compartido ni instalar otra UI sin aprobación.
5. Usar tokens y Heroicons; no hardcodear colores ni sustituir patrones accesibles.
6. Ejecutar typecheck, lint, pruebas y estados relevantes; reportar desviaciones y faltantes.
7. Si falta elemento, proponer RFC reutilizable antes de promoverlo al catálogo; no crear duplicado global.

Ejemplo de entrada de catálogo (propuesta, no API existente):

```yaml
id: L01
name: ApplicationShell
category: layout
status: proposed
priority: P0
contractVersion: '2.3'
implementation: null
regions: [global-header, sidebar, main]
variants: [standard, collapsed, mobile-overlay]
uses: [B01, B02]
patterns: [P01, P10, P14, P16]
references:
  - https://www.patternfly.org/components/page/design-guidelines/
  - https://www.carbondesignsystem.com/building-blocks/core/patterns/global-header
acceptance: [keyboard, focus-return, responsive, theme, package-build]
```

No publicar import hasta que build y prueba de consumo demuestren existencia. Skill debe distinguir stable/experimental y reportar elementos ausentes. Test de agentes: misma tarea CRUD y shell en workspace limpio, mismo modelo/configuración y contexto; medir compilación al primer intento, errores de API, duplicación, hardcodes, incumplimientos visuales y accesibilidad. Registrar evidencia, no inferir superioridad por existencia de MCP.

## 10. Calidad y criterios de aceptación globales

| Control | Evidencia requerida |
|---|---|
| Tokens | generación reproducible, no drift con YAML, tema claro/oscuro |
| API | typecheck, exports, package install en app independiente |
| Componentes | unit/integration, formularios, eventos, estados |
| Layouts | 375/768/1024/1440, además límites 640/768/1024/1280/1536 según caso; sin scroll global horizontal |
| Accesibilidad | axe-core sin violaciones críticas/serias pendientes y revisión manual teclado/foco/contraste/lector; no afirmar conformidad solo por automatización |
| Interacción | Escape, foco inicial y retorno, click/teclado, hit targets ≥44×44, reduced motion |
| Visual | snapshots light/dark por variantes, revisión humana y baselines versionadas |
| Distribución | build AOT, CSS producción, peer dependencies, SSR/hydration si aplica, smoke test |
| Agentes | tarea reproducible, API aprobada, ningún hardcode/duplicado sin excepción |
| Licencias | inventario de procedencia, avisos y aprobación de recursos copiados |

Definition of Done: ficha aprobada, código y docs alineados, tests verdes, revisión de accesibilidad manual aplicable, variantes y temas, changelog, versionado y ejemplo ejecutable. No marcar stable si falta evidencia. CI: validar contrato→generar tokens/catálogo→lint/typecheck→unit/integration→build→smoke consumidor→visual/a11y→aprobación→release. Fijar versiones y revisar actualizaciones de Brain/Helm por separado. Mantener SemVer, deprecación documentada y migraciones para breaking changes.

## 11. Roadmap por puertas de aceptación

| Hito | Entrega | Puerta |
|---|---|---|
| M0 | Auditar YAML, MD, CSS, skills y repos; matriz de referencias y licencias | resolver ambigüedades de contrato y compatibilidad |
| M1 | Adaptador Spartan, tokens, tema, workspace, Storybook mínimo | build + consumo CSS externo + dark mode |
| M2 | Corte vertical P0: C esenciales, B01–B08, L01/L03, patterns pertinentes | pantalla CRUD de muestra funcional con datos ficticios |
| M3 | Empaquetado y skill Bigso UI + catálogo generado | instalar en app independiente y prueba agente |
| M4 | Piloto SSO (L07) y/o Admin (L01/L03) según superficie | revisión real, regresión, aceptación de equipo |
| M5 | Ampliar P1: settings, detail, dashboard, master-detail | casos reales y pruebas por layout |
| M6 | Estabilizar distribución y gobernanza | release estable, migraciones y adopción gradual |
| M7 | P2 bajo demanda | RFC y justificación por caso de producto |

No implementar todo el catálogo antes del primer corte vertical. MVP no incluye gráficos avanzados, calendario custom, file manager, Kanban, editor rico, permisos de negocio ni migración completa. Sin estimación cerrada hasta auditar repos y validar empaquetado. El primer ejercicio debe permitir a un agente construir una pantalla de gestión de clientes con shell, tabla, filtros, paginación, estados y diálogo sin CSS ad hoc. Luego validar autenticación y un tema de producto alternativo.

## 12. Gobernanza y decisiones pendientes

Propuesta de roles: responsable de contrato aprueba cambios normativos; maintainer UI aprueba API y dependencias; equipo producto propone casos de uso y valida integración; agente ejecuta dentro de permisos, no aprueba excepciones. RFC incluye problema, reutilización, referencias, alternativas, API, accesibilidad, impacto, licencia y plan de migración. Los valores 256/64, breakpoints de colapso, padding de shell, variantes y nombres de paquetes son propuestas, no decisiones ya aprobadas. Revisar necesidad de tema de producto, estrategia CSS de distribución, versionado Angular soportado, registro, librería de charts y política de excepciones. Mantener contrato corporativo actual hasta aprobación de cambios.

## 13. Fuentes y limitaciones

Fuente primaria aportada: HTML completo de Bigso Corporate Design System v2.3 (29/11/2026), secciones 01–13 y enlaces de fuentes. No se pudo abrir el YAML descargable directamente; verificar contenido real de YAML/Markdown/CSS y skills antes de ejecutar M0. No se inspeccionó el repositorio interno ni se compiló Angular. Las fichas son especificaciones propuestas, no resultados de implementación. Las referencias públicas consultadas sustentan la asignación de responsabilidades; no constituyen auditoría exhaustiva de todos sus bloques ni de licencias individuales.

- Bigso: https://www.bigso.cloud/design-system
- Spartan: https://spartan.ng/documentation/installation ; https://spartan.ng/documentation/skills ; https://spartan.ng/documentation/changelog
- PatternFly: https://www.patternfly.org/foundations-and-styles/layouts/overview/ ; https://www.patternfly.org/components/page/design-guidelines/ ; https://www.patternfly.org/patterns/overview/
- Carbon: https://www.carbondesignsystem.com/building-blocks/core/patterns/overview ; https://www.carbondesignsystem.com/building-blocks/core/patterns/forms ; https://www.carbondesignsystem.com/building-blocks/core/patterns/global-header
- TailAdmin: https://demo.tailadmin.com/ ; https://github.com/TailAdmin/free-angular-tailwind-dashboard
- shadcn/ui: https://ui.shadcn.com/blocks
- Preline: https://preline.co/blocks/

**Resultado esperado:** un lenguaje de interfaz ejecutable y documentado, con composición consistente, independencia de marca por producto y una ruta de implementación verificable tanto para humanos como para agentes.
