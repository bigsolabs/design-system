# Ficha visual y de interacción — referencia TailAdmin Angular

## Propósito y límites

Referencia de observación para analizar el demo público de TailAdmin Angular. Describe lo que se ve y lo que anuncia su interfaz; no establece decisiones del Design System BIGSO ni garantiza que el demo conecte con servicios reales. Inventario completo de rutas: [inventario-vistas.md](./inventario-vistas.md).

## Capturas verificables

Las capturas son viewport de navegador y representan estados puntuales. No son mocks.

| Vista/estado | Captura |
|---|---|
| Dashboard E-commerce, escritorio claro | ![Dashboard E-commerce escritorio](./screenshots/01-ecommerce-desktop.png) |
| Analytics | ![Analytics](./screenshots/02-analytics.png) |
| Form Elements | ![Formulario](./screenshots/03-form-elements.png) |
| Data Tables | ![Tablas avanzadas](./screenshots/04-data-tables.png) |
| Dialogs, catálogo | ![Catálogo de diálogos](./screenshots/05-dialogs.png) |
| Sign In | ![Autenticación](./screenshots/06-signin.png) |
| Dashboard, emulación dark | ![Dashboard oscuro](./screenshots/07-ecommerce-dark.png) |
| Dashboard, viewport móvil 390×844 | ![Dashboard móvil](./screenshots/08-ecommerce-mobile.png) |
| Dialog predeterminado abierto | ![Dialog abierto](./screenshots/09-dialog-open.png) |

## Sistema visual observado

### Tipografía y color

- Familia tipográfica calculada: `Outfit, sans-serif`.
- Texto base observado: 16px/24px. Navegación: 14px/20px, peso 500.
- Fondo de contenido claro: `#f9fafb`; superficies de sidebar/topbar: `#ffffff`; texto principal: `#101828`; texto secundario común: grises de Tailwind.
- Separadores: `#e4e7ec`; fondo neutro suave: `#f2f4f7`.
- Primario/brand: escala aproximada observada en CSS vars: 50 `#ecf3ff`, 100 `#dde9ff`, 200 `#c2d6ff`, 300 `#9cb9ff`, 400 `#7592ff`, 500 `#465fff`, 600 `#3641f5`, 700 `#2a31d8`, 800 `#252dae`, 900 `#262e89`, 950 `#161950`.
- Escala gris observada: 50 `#f9fafb`, 100 `#f2f4f7`, 200 `#e4e7ec`, 300 `#d0d5dd`, 400 `#98a2b3`, 500 `#667085`, 600 `#475467`, 700 `#344054`, 800 `#1d2939`, 900 `#101828`, 950 `#0c111d`.
- La interfaz usa colores semánticos de éxito, advertencia y error, y variantes de badge/alerta. Sus valores completos deben extraerse por componente antes de reutilizarlos como tokens.
- Los nombres de variables CSS de Tailwind, librerías de charts, calendario, mapas y otros vendors aparecen en el runtime. No deben confundirse automáticamente con tokens propios del producto.

### Geometría y composición

- Sidebar fijo de escritorio: 290px, altura de viewport, fondo blanco, padding horizontal 20px y borde derecho gris.
- Topbar sticky: 77px de alto en escritorio; empieza tras el sidebar. Tiene control de sidebar, búsqueda/atajo `⌘ K`, tema, notificaciones y perfil.
- Área de trabajo: lienzo gris claro, contenedor centrado con máximo del breakpoint 2XL, padding móvil 16px y desde md 24px (según clases observadas).
- Dashboard E-commerce organiza tarjetas y paneles en grilla de 12 columnas: métricas, objetivo mensual, gráfico de ventas, demografía y tabla de órdenes.
- Tarjetas blancas con borde tenue, radios redondeados; composición densa de dashboard con espacios entre paneles y jerarquía por título, cifra y delta.
- Estado seleccionado de menú observado: fondo azul muy pálido `#ecf3ff`, texto/icono brand `#465fff`, radio 8px, padding aproximado 8×12px, altura 40px.
- Iconografía predominante SVG; datos/gráficas cambian entre SVG/canvas por vista. Las imágenes de productos y perfiles actúan como contenido de ejemplo.

### Modo oscuro y responsive

- Se inspeccionaron una emulación de preferencia oscura y una ventana móvil. Son evidencia de representación de esos estados, no una auditoría completa de contraste ni de cada ruta/componente.
- Dark mode se puede cambiar desde el botón de tema en topbar. El comportamiento exacto de persistencia entre recarga/rutas y el soporte de todos los estados necesitan verificación específica.
- En móvil se reduce el viewport a 390×844; la navegación lateral se controla con “Toggle Sidebar”. La captura sirve para documentar la adaptación, no asegura cada breakpoint intermedio.
- Las gráficas, tablas, formularios y diálogos requieren revisar por separado overflow, foco, teclado, orden de lectura, scroll y tamaños táctiles.

## Inventario de patrones de comportamiento

| Patrón | Evidencia visible | Estado |
|---|---|---|
| Navegación principal | Sidebar con secciones plegables, enlaces de ruta y ruta activa | Estructura y rutas inspeccionadas; todas las secuencias de teclado/aria no auditadas |
| Búsqueda/comandos | Campo “Search or type command...” y botón `⌘ K` | Presencia observada; búsqueda global/atajo no probado |
| Cambio de tema | Botón “Toggle theme” en topbar | Emulación clara/oscura inspeccionada; persistencia no verificada |
| Notificaciones y menú usuario | Botones “Toggle notifications” y “User Musharof” | Menús no inspeccionados exhaustivamente |
| Selector de periodo | “12 months / 30 days / 7 days / 24 hours” y Today/Week/Month en dashboards | Controles visibles; actualización real de datasets pendiente |
| Filtrado/listado | Filter, Export, selector de filas, casillas y paginación | Controles visibles; filtrado/paginado/export real pendiente |
| Formularios | Inputs, password reveal, selectores, textarea, checkbox/radio en catálogo y páginas | Campos inventariados; validación, envío, errores y persistencia sin probar |
| Dialog | Página de catálogo con variantes default, formulario, éxito, destructivo y pantalla completa. Default abre diálogo modal con cierre, texto y acciones “Close”/“Save Changes” | Apertura default observada. Guardado, formulario y eliminación no ejecutados |
| Tabs | Vistas default/line variant y pestañas Overview, Notification, Analytics, Customers | Presencia observada; teclado, paneles y estado seleccionado deben verificarse |
| Tooltip/popover/dropdown | Vistas específicas con posiciones y tipos | Declaración visual de variantes; todos los disparadores/posiciones no probados |
| Carousel | Controles previo/siguiente e indicadores numerados | Affordance detectada; ciclo, pausa y accesibilidad por verificar |
| Estados de carga/resultado | Spinners, success, error, empty states | Variantes de presentación; transiciones con backend no disponibles/investigadas |
| Mapa | Controles zoom/home y ubicación | Vistas observadas; proveedor, datos y operación fuera de demo pendientes |
| Calendario | Navegación de mes, selector Month, Add Event | Presencia observada; creación/edición de eventos no probada |

## Comportamientos comprobados frente a inferidos

- **Comprobado en navegador:** rutas alcanzables por navegación SPA, textos y estructura DOM visibles, controles de catálogo visibles, estados claro/oscuro por emulación, tamaño viewport móvil, y apertura de diálogo predeterminado.
- **Inferido sólo por nombre/control:** submit, guardar, eliminar, refund, enviar, exportar, cargar archivos, activar integraciones, recuperar contraseña, verificar código, cambiar filtros/datasets, persistir tema/datos o comunicarse con API.
- No se realizaron acciones con efecto externo; la página es demo pública. No se interpretan etiquetas “Save”, “Refund” o “Delete” como funcionalidades de producción confirmadas.

## Preguntas que el inventario deja abiertas para una replicación posterior

1. Qué páginas/estados tienen prioridad y cuáles son sólo showcases de componentes.
2. Qué interacciones deben ser funcionales en el producto y con qué modelo/API.
3. Especificación exacta de breakpoints, espaciado, radios, sombras y estados de foco/hover/disabled.
4. Modo oscuro por componente: contraste, charts, mapas, overlays y estados transitorios.
5. Versiones/dependencias fuente y límites de licencia antes de reutilizar implementaciones o assets.
