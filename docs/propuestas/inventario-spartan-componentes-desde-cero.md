# Inventario Spartan para el runbook Bigso UI

**Tipo:** línea base nueva para planificar cobertura visual.  
**Fuente:** repositorio oficial de Spartan, etiqueta `v1.11.2`, descargado por Carlos Montes en `/Users/cmontes/BIGSO/beta-lab/spartan`.  
**Estado:** inventario levantado desde cero e integrado en el runbook de Bigso UI. ADR-0034 fija la procedencia y el alcance.

## Propósito

Establecer el universo visible de componentes que el runbook de Bigso debe explicar y demostrar, usando Foundations Bigso y el estilo Luma como lenguaje visual. La lista refleja los 65 componentes publicados en la etiqueta Spartan `v1.11.2`.

Cada fila cuenta con ficha navegable, descripción, API disponible, ejemplos/snippets oficiales y enlaces de procedencia. El build valida los módulos de demostración; la columna no declara una revisión visual manual de cada variante. Cuando un elemento no tiene API o estado aplicable, el runbook lo señala en vez de inventarle estados.

## Componentes oficiales

| # | Componente (nombre oficial) | Grupo inicial para navegación del runbook | Cobertura de demostración |
|---:|---|---|---|
| 1 | Accordion | Navegación y divulgación | Integrado |
| 2 | Alert | Feedback | Integrado |
| 3 | Alert Dialog | Overlays | Integrado |
| 4 | Aspect Ratio | Presentación de contenido | Integrado |
| 5 | Attachment | Archivos | Integrado |
| 6 | Autocomplete | Formularios y selección | Integrado |
| 7 | Avatar | Identidad | Integrado |
| 8 | Badge | Feedback y etiquetas | Integrado |
| 9 | Breadcrumb | Navegación | Integrado |
| 10 | Bubble | Mensajería | Integrado |
| 11 | Button | Acciones | Integrado |
| 12 | Button Group | Acciones | Integrado |
| 13 | Calendar | Fecha y hora | Integrado |
| 14 | Card | Contenedores | Integrado |
| 15 | Carousel | Presentación de contenido | Integrado |
| 16 | Chart | Datos y visualización | Integrado |
| 17 | Checkbox | Formularios y selección | Integrado |
| 18 | Code Block | Contenido técnico | Integrado |
| 19 | Collapsible | Navegación y divulgación | Integrado |
| 20 | Combobox | Formularios y selección | Integrado |
| 21 | Command | Navegación y acciones | Integrado |
| 22 | Context Menu | Menús | Integrado |
| 23 | Data Table | Datos y tablas | Integrado |
| 24 | Date Picker | Fecha y hora | Integrado |
| 25 | Dialog | Overlays | Integrado |
| 26 | Drawer | Overlays | Integrado |
| 27 | Dropdown Menu | Menús | Integrado |
| 28 | Empty | Estados | Integrado |
| 29 | Field | Formularios | Integrado |
| 30 | Hover Card | Overlays | Integrado |
| 31 | Input Group | Formularios | Integrado |
| 32 | Input OTP | Formularios y autenticación | Integrado |
| 33 | Input | Formularios | Integrado |
| 34 | Item | Contenedores y listas | Integrado |
| 35 | Kbd | Ayuda y convenciones | Integrado |
| 36 | Label | Formularios | Integrado |
| 37 | Marker | Indicadores | Integrado |
| 38 | Menubar | Navegación | Integrado |
| 39 | Message | Mensajería | Integrado |
| 40 | Message Scroller | Mensajería | Integrado |
| 41 | Native Select | Formularios y selección | Integrado |
| 42 | Navigation Menu | Navegación | Integrado |
| 43 | Pagination | Datos y navegación | Integrado |
| 44 | Popover | Overlays | Integrado |
| 45 | Progress | Feedback | Integrado |
| 46 | Questionnaire | Formularios | Integrado |
| 47 | Radio Group | Formularios y selección | Integrado |
| 48 | Resizable | Estructura y paneles | Integrado |
| 49 | Scroll Area | Estructura y desplazamiento | Integrado |
| 50 | Select | Formularios y selección | Integrado |
| 51 | Separator | Estructura y agrupación | Integrado |
| 52 | Sheet | Overlays | Integrado |
| 53 | Sidebar | Navegación y estructura | Integrado |
| 54 | Skeleton | Estados | Integrado |
| 55 | Slider | Formularios y selección | Integrado |
| 56 | Sonner (Toast) | Feedback | Integrado |
| 57 | Spinner | Estados | Integrado |
| 58 | Switch | Formularios y selección | Integrado |
| 59 | Table | Datos y tablas | Integrado |
| 60 | Tabs | Navegación y divulgación | Integrado |
| 61 | Textarea | Formularios | Integrado |
| 62 | Toggle | Acciones y selección | Integrado |
| 63 | Toggle Group | Acciones y selección | Integrado |
| 64 | Tooltip | Ayuda contextual | Integrado |
| 65 | Trace | Datos y seguimiento | Integrado |

**Total inventariado: 65 componentes.** Los grupos son una organización inicial del runbook, no categorías oficiales de Spartan.

**Cobertura implementada:** 65 fichas, 524 demos cargables y contratos API incorporados; instalación y build de producción exitosos. “Integrado” acredita presencia y compilación. No acredita revisión visual/teclado manual de cada demo. Evidencia en [verificación del catálogo integral](../verificaciones/catalogo-integral-spartan-v1.11.2.md).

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

## Fuentes

- [Catálogo oficial de componentes](https://spartan.ng/components)
- [Introducción a Spartan UI](https://www.spartan.ng/documentation/introduction)
- [Instalación y separación Brain/Helm](https://www.spartan.ng/documentation/installation)
- [Configuración `components.json` y estilos disponibles](https://www.spartan.ng/documentation/components-json)
