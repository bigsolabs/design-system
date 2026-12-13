# Inventario Spartan para el runbook Bigso UI

**Tipo:** línea base nueva para planificar cobertura visual.
**Fuente:** catálogo oficial de componentes de Spartan, consultado el 2026-12-12: <https://spartan.ng/components>.
**Estado:** inventario levantado desde cero; no es auditoría de compatibilidad ni reconciliación con paquetes, catálogos o runbooks previos.

## Propósito

Establecer el universo visible de componentes que el runbook de Bigso debe explicar y demostrar, usando Foundations Bigso y el estilo Luma como lenguaje visual. La lista refleja los nombres publicados en el catálogo oficial consultado. No afirma que cada pieza esté instalada, exportada o disponible en la versión local de Spartan.

Cada fila es una ficha de demostración por completar: ejemplo básico, variantes/estados ofrecidos por la API, interacción de teclado pertinente, representación clara y oscura, comportamiento adaptable y nota de uso. Cuando un elemento no aplique (por ejemplo, una primitiva sin apariencia visual propia), se documentará como tal en vez de inventarle estados.

## Componentes oficiales

| # | Componente (nombre oficial) | Grupo inicial para navegación del runbook | Cobertura de demostración |
|---:|---|---|---|
| 1 | Accordion | Navegación y divulgación | Pendiente |
| 2 | Alert | Feedback | Pendiente |
| 3 | Alert Dialog | Overlays | Pendiente |
| 4 | Aspect Ratio | Presentación de contenido | Pendiente |
| 5 | Attachment | Archivos | Pendiente |
| 6 | Autocomplete | Formularios y selección | Pendiente |
| 7 | Avatar | Identidad | Pendiente |
| 8 | Badge | Feedback y etiquetas | Pendiente |
| 9 | Breadcrumb | Navegación | Pendiente |
| 10 | Bubble | Mensajería | Pendiente |
| 11 | Button | Acciones | Pendiente |
| 12 | Button Group | Acciones | Pendiente |
| 13 | Calendar | Fecha y hora | Pendiente |
| 14 | Card | Contenedores | Pendiente |
| 15 | Carousel | Presentación de contenido | Pendiente |
| 16 | Chart | Datos y visualización | Pendiente |
| 17 | Checkbox | Formularios y selección | Pendiente |
| 18 | Code Block | Contenido técnico | Pendiente |
| 19 | Collapsible | Navegación y divulgación | Pendiente |
| 20 | Combobox | Formularios y selección | Pendiente |
| 21 | Command | Navegación y acciones | Pendiente |
| 22 | Context Menu | Menús | Pendiente |
| 23 | Data Table | Datos y tablas | Pendiente |
| 24 | Date Picker | Fecha y hora | Pendiente |
| 25 | Dialog | Overlays | Pendiente |
| 26 | Drawer | Overlays | Pendiente |
| 27 | Dropdown Menu | Menús | Pendiente |
| 28 | Empty | Estados | Pendiente |
| 29 | Field | Formularios | Pendiente |
| 30 | Hover Card | Overlays | Pendiente |
| 31 | Input Group | Formularios | Pendiente |
| 32 | Input OTP | Formularios y autenticación | Pendiente |
| 33 | Input | Formularios | Pendiente |
| 34 | Item | Contenedores y listas | Pendiente |
| 35 | Kbd | Ayuda y convenciones | Pendiente |
| 36 | Label | Formularios | Pendiente |
| 37 | Marker | Indicadores | Pendiente |
| 38 | Menubar | Navegación | Pendiente |
| 39 | Message | Mensajería | Pendiente |
| 40 | Message Scroller | Mensajería | Pendiente |
| 41 | Native Select | Formularios y selección | Pendiente |
| 42 | Navigation Menu | Navegación | Pendiente |
| 43 | Pagination | Datos y navegación | Pendiente |
| 44 | Popover | Overlays | Pendiente |
| 45 | Progress | Feedback | Pendiente |
| 46 | Questionnaire | Formularios | Pendiente |
| 47 | Radio Group | Formularios y selección | Pendiente |
| 48 | Resizable | Estructura y paneles | Pendiente |
| 49 | Scroll Area | Estructura y desplazamiento | Pendiente |
| 50 | Select | Formularios y selección | Pendiente |
| 51 | Separator | Estructura y agrupación | Pendiente |
| 52 | Sheet | Overlays | Pendiente |
| 53 | Sidebar | Navegación y estructura | Pendiente |
| 54 | Skeleton | Estados | Pendiente |
| 55 | Slider | Formularios y selección | Pendiente |
| 56 | Sonner (Toast) | Feedback | Pendiente |
| 57 | Spinner | Estados | Pendiente |
| 58 | Switch | Formularios y selección | Pendiente |
| 59 | Table | Datos y tablas | Pendiente |
| 60 | Tabs | Navegación y divulgación | Pendiente |
| 61 | Textarea | Formularios | Pendiente |
| 62 | Toggle | Acciones y selección | Pendiente |
| 63 | Toggle Group | Acciones y selección | Pendiente |
| 64 | Tooltip | Ayuda contextual | Pendiente |
| 65 | Trace | Datos y seguimiento | Pendiente |

**Total inventariado: 65 componentes.** Los grupos son una organización inicial del runbook, no categorías oficiales de Spartan.

## Otras secciones publicadas por Spartan

El sitio oficial también publica dos utilidades y tres apartados de formularios. Se registran aparte porque no aparecen dentro del catálogo de componentes:

| Elemento | Tipo publicado | Tratamiento inicial en el runbook |
|---|---|---|
| Scroll Fade | Utility | Evaluar ficha demostrativa de utilidad |
| Shimmer | Utility | Evaluar ficha demostrativa de utilidad |
| Forms | Documentación de formularios | Índice de patrones; no contar como componente adicional |
| Reactive Forms | Documentación de formularios | Índice de patrones; no contar como componente adicional |
| Signal Forms | Documentación de formularios | Índice de patrones; no contar como componente adicional |

## Criterio de completitud de esta capa

La capa de componentes se podrá declarar completa cuando el runbook tenga una entrada navegable para cada uno de los 65 componentes, y cada entrada:

1. Identifique el componente Spartan y su propósito, distinguiendo comportamiento Brain de presentación Helm cuando la documentación de Spartan lo permita.
2. Muestre una composición funcional con Foundations Bigso y tratamiento visual Luma.
3. Exponga variantes y estados documentados/aplicables, con ejemplos claros y oscuros.
4. Permita probar las interacciones relevantes con teclado y puntero, además de tamaños de pantalla pertinentes.
5. Enlace la fuente oficial y deje explícitas las limitaciones, adaptaciones Bigso y estados aún no cubiertos.

Las brechas del catálogo oficial se registran como bloqueos o adaptaciones requeridas. No se sustituyen silenciosamente por componentes inventados ni se cuentan como cubiertas por una captura estática.

## Cobertura del baseline visible en Bigso UI (2026-12-12)

El runbook en `/?demo=runbook` conserva las 65 entradas del catálogo oficial y contrasta su disponibilidad contra el API público de `@bigso/ui` en el baseline aprobado. Este cotejo se hace para clasificar la cobertura del consumidor; no cambia la versión de Spartan ni afirma compatibilidad con el catálogo oficial completo.

- **23 componentes del catálogo oficial tienen representación funcional a través del API público de Bigso UI** y cuentan con una ruta de demostración: la vista de controles base (`/`) y `/?demo=spartan`. Algunas recetas usan wrappers Bigso; Chart, por ejemplo, se presenta mediante `BigsoSeriesChartComponent`, que integra la receta Spartan Chart. No se afirma que todos los nombres Hlm se exporten como símbolos públicos directos.
- **42 componentes no están expuestos por el API público del baseline**; el runbook enlaza a su ficha oficial e indica que no están disponibles en esta versión. Los componentes Bigso que tienen funciones parecidas no se cuentan como equivalentes Spartan.
- Las fichas de `/?demo=spartan` muestran Accordion, Button Group, Carousel, Chart, Progress, Spinner y Tabs; la vista raíz demuestra los componentes base restantes. Cada entrada ofrece la demo pertinente y el enlace directo a la ficha oficial.
- El índice es buscable y filtrable por las 65 entradas, componentes presentes y componentes fuera del baseline. La vista está construida con tokens Bigso/Luma, landmarks y estados accesibles.

Este conteo se valida contra `packages/ui-angular/projects/ui-angular/src/public-api.ts`, no por la mera existencia de una carpeta interna en la biblioteca. La lista y sus rutas se mantienen en `apps/catalog/src/runbook.ts`.

### Estados y variantes mostrados en las demos

| Componente | Ejemplos interactivos de variante/estado |
|---|---|
| Accordion | Abierto, cerrado, secciones mutuamente excluyentes y sección deshabilitada; Enter/Espacio. |
| Alert | Informativa y destructiva. |
| Badge | Default, secondary, destructive, outline, ghost y link. |
| Breadcrumb | Enlaces y página actual. |
| Button | Default, secondary, destructive, outline, ghost, link y disabled; la receta Bigso añade tamaños y loading. |
| Button Group | Grupo de acciones, texto/separador, disabled y resultado anunciado. |
| Card | Header, descripción, contenido y footer; tarjeta de contenido breve. |
| Carousel | Tres diapositivas, controles anterior/siguiente con extremos disabled, teclado y texto de posición. |
| Chart | Barras y línea, valores como datos textuales accesibles. |
| Checkbox | Marcado/desmarcado, mixto y disabled. |
| Dialog | Abrir/cerrar, Escape y gestión de foco en la demostración del componente. |
| Dropdown Menu | Acciones de fila, opción disabled y navegación de menú por teclado. |
| Field | Requerido, ayuda, error y foco al primer campo inválido. |
| Input | Texto/correo, válido/inválido, required, readonly y disabled. |
| Label | Etiquetas asociadas a controles reales por `for`/`id`. |
| Native Select | Opciones habilitadas y disabled, requerido y validación. |
| Pagination | Anterior/siguiente con límites deshabilitados. |
| Progress | Valores 0%, 68% y 100%. |
| Skeleton | Placeholder de carga, oculto al árbol accesible. |
| Spinner | Dos tamaños y nombres accesibles. |
| Table | Encabezado/caption semánticos y orden ascendente/descendente. |
| Tabs | Tres paneles, selección por teclado y pestaña disabled. |
| Textarea | Nota editable, readonly y disabled mediante controles del formulario. |

## Fuentes

- [Catálogo oficial de componentes](https://spartan.ng/components)
- [Introducción a Spartan UI](https://www.spartan.ng/documentation/introduction)
- [Instalación y separación Brain/Helm](https://www.spartan.ng/documentation/installation)
- [Configuración `components.json` y estilos disponibles](https://www.spartan.ng/documentation/components-json)
