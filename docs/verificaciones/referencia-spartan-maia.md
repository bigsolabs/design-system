# Verificación de la base de la referencia Bigso

Fecha 10 de diciembre de 2026. Evidencia de trabajo interno del [objetivo aprobado](../propuestas/objetivo-bigso-spartan-tailadmin.md).

| Evidencia | Resultado |
|---|---|
| Alcance | Las 92 rutas de la [matriz](../matriz-spartan-tailadmin.md) coinciden con el inventario, en el mismo orden y sin duplicados. La matriz aún no acredita recorridos completos. |
| Estilo | Maia seleccionado en [ADR-0030](../decisions/0030-maia-estilo-base-de-spartan.md). Se compararon botón, campo y tarjeta en claro y oscuro con la misma paleta. |
| Iconografía | Las 17 correspondencias de [ADR-0029](../decisions/0029-iconografia-lucide-con-spartan.md) se registraron en el contrato de marca. Las diez fuentes derivadas coinciden con `brand`. La generación y comprobación de 291 tokens pasaron. |
| Biblioteca | Compiló en la copia de verificación y pasaron 40 pruebas con el layout administrativo y el menú de perfil migrado a Lucide. |
| Consumidor | La instalación limpia y `npm run check` pasaron en la copia de verificación con Angular 22.3.0, Tailwind 4.3.5, Brain 1.11.2 y Ng Icons core/Lucide 32.0.0. El tarball final añade el aviso MIT y su integridad coincide con el lockfile aplicado al piloto. |
| Navegador | En escritorio se verificaron sidebar visible, enlace activo con `aria-current` y ausencia de desbordamiento. A 375×812 y con movimiento reducido, el botón de 44×44 px abrió el diálogo de navegación, el foco pasó al primer enlace y Escape cerró y devolvió el foco al botón. [Captura móvil](../propuestas/tailadmin-angular-reference/screenshots/bigso-marco-maia-movil.png). |

## Resumen de comercio

`/design-system/referencia` usa datos locales deterministas. Muestra tres indicadores, dos períodos de ventas, objetivo mensual con la barra al 76 %, clientes por ciudad y pedidos con búsqueda y recuento anunciado.

- [Escritorio claro 1440×900](../propuestas/tailadmin-angular-reference/screenshots/bigso-comercio-escritorio-claro.png) y [móvil oscuro 375×812](../propuestas/tailadmin-angular-reference/screenshots/bigso-comercio-movil-oscuro.png) en Chromium.
- La regresión `tests-e2e/referencia-comercio.spec.ts` pasó 2 de 2. Verifica que la flecha cambie el período y la gráfica, progreso, nombre accesible de búsqueda, coincidencia singular, estado vacío, recuperación al limpiar y ancho de página. En móvil, el contenido más ancho que la tabla se desplaza dentro de su región. El alias de superficie de pestañas coincide con el lienzo en ambos temas.
- La inspección de navegador confirmó el render de gráficas SVG, el color de fondo esperado por tema y el control móvil de navegación. Los valores están disponibles también como datos textuales desplegables.
- Compilaron biblioteca y consumidor. La biblioteca pasó 40 pruebas. En el frontend aislado pasaron arquitectura, lint, tipos, seis pruebas y build. El paquete `bigso-ui-maia-comercio.tgz` y su lockfile se instalaron en el frontend real y pasó su comprobación de tipos.

La tabla usa HTML semántico y el contenedor desplazable de la receta Table. La visualización usa la receta Chart de Spartan con TanStack 0.16.0 y color de marca. El producto conserva los datos y la lógica de filtrado.

## Dashboards

Las once rutas de dashboards, incluido el resumen de comercio, pasaron **22 de 22** recorridos de Chromium mediante `referencia-comercio.spec.ts` y `referencia-dashboards.spec.ts`. Cada prueba abre el destino, comprueba el ancho, la presencia de las regiones y la actualización del gráfico al cambiar el período o la categoría. Se verificaron también la selección y el recuento de CRM, el avance y retroceso rápido de Mercados, los filtros y estados vacíos de Suscripciones y Ventas, los envíos por categoría, los movimientos por mes y el cierre con Escape, retorno de foco y guardado local de una reunión. Logística presenta un mapa esquemático local con paradas rotuladas.

| Dashboard | Sufijo de referencia | Chromium 1440×900 claro y 375×812 oscuro |
|---|---|---|
| Analítica web | `/analytics` | [Escritorio](../propuestas/tailadmin-angular-reference/screenshots/dashboards-maia/analytics-escritorio-claro.png) · [Móvil](../propuestas/tailadmin-angular-reference/screenshots/dashboards-maia/analytics-movil-oscuro.png) |
| Marketing | `/marketing` | [Escritorio](../propuestas/tailadmin-angular-reference/screenshots/dashboards-maia/marketing-escritorio-claro.png) · [Móvil](../propuestas/tailadmin-angular-reference/screenshots/dashboards-maia/marketing-movil-oscuro.png) |
| CRM | `/crm` | [Escritorio](../propuestas/tailadmin-angular-reference/screenshots/dashboards-maia/crm-escritorio-claro.png) · [Móvil](../propuestas/tailadmin-angular-reference/screenshots/dashboards-maia/crm-movil-oscuro.png) |
| Mercados | `/stocks` | [Escritorio](../propuestas/tailadmin-angular-reference/screenshots/dashboards-maia/stocks-escritorio-claro.png) · [Móvil](../propuestas/tailadmin-angular-reference/screenshots/dashboards-maia/stocks-movil-oscuro.png) |
| Suscripciones | `/saas` | [Escritorio](../propuestas/tailadmin-angular-reference/screenshots/dashboards-maia/saas-escritorio-claro.png) · [Móvil](../propuestas/tailadmin-angular-reference/screenshots/dashboards-maia/saas-movil-oscuro.png) |
| Logística | `/logistics` | [Escritorio](../propuestas/tailadmin-angular-reference/screenshots/dashboards-maia/logistics-escritorio-claro.png) · [Móvil](../propuestas/tailadmin-angular-reference/screenshots/dashboards-maia/logistics-movil-oscuro.png) |
| Uso de IA | `/ai` | [Escritorio](../propuestas/tailadmin-angular-reference/screenshots/dashboards-maia/ai-escritorio-claro.png) · [Móvil](../propuestas/tailadmin-angular-reference/screenshots/dashboards-maia/ai-movil-oscuro.png) |
| Ventas | `/sales` | [Escritorio](../propuestas/tailadmin-angular-reference/screenshots/dashboards-maia/sales-escritorio-claro.png) · [Móvil](../propuestas/tailadmin-angular-reference/screenshots/dashboards-maia/sales-movil-oscuro.png) |
| Finanzas | `/finance` | [Escritorio](../propuestas/tailadmin-angular-reference/screenshots/dashboards-maia/finance-escritorio-claro.png) · [Móvil](../propuestas/tailadmin-angular-reference/screenshots/dashboards-maia/finance-movil-oscuro.png) |
| Personas | `/hr` | [Escritorio](../propuestas/tailadmin-angular-reference/screenshots/dashboards-maia/hr-escritorio-claro.png) · [Móvil](../propuestas/tailadmin-angular-reference/screenshots/dashboards-maia/hr-movil-oscuro.png) |

El carrusel sigue la receta Maia de Spartan. Se sincroniza con el índice real de Embla tras cada comando para que dos pulsaciones seguidas conserven el indicador correcto. Las pruebas de ambos tamaños se ejecutaron con movimiento reducido. El diálogo de Personas usa el overlay de Angular CDK y el manejo de foco de Brain.

## Operaciones de comercio

La suite Chromium de referencia pasó **34 de 34 recorridos**, con 12 nuevos recorridos que cubren ocho rutas operativas en escritorio claro y móvil oscuro. La prueba abre el detalle filtrado y retorna al listado en los flujos de factura y transacción. Verifica también la selección por período, la restauración de foco al cerrar los diálogos, la vista previa de producto con nombre de archivo local y la alta de factura con recálculo al agregar y quitar renglones. Los ejemplos permanecen en memoria durante la sesión.

| Vista | Sufijo de referencia | Chromium 1440×900 claro y 375×812 oscuro |
|---|---|---|
| Listado de productos | `/products-list` | [Escritorio](../propuestas/tailadmin-angular-reference/screenshots/operaciones-maia/products-list-escritorio-claro.png) · [Móvil](../propuestas/tailadmin-angular-reference/screenshots/operaciones-maia/products-list-movil-oscuro.png) |
| Ficha de producto | `/add-product` | [Escritorio](../propuestas/tailadmin-angular-reference/screenshots/operaciones-maia/add-product-escritorio-claro.png) · [Móvil](../propuestas/tailadmin-angular-reference/screenshots/operaciones-maia/add-product-movil-oscuro.png) |
| Facturación | `/billing` | [Escritorio](../propuestas/tailadmin-angular-reference/screenshots/operaciones-maia/billing-escritorio-claro.png) · [Móvil](../propuestas/tailadmin-angular-reference/screenshots/operaciones-maia/billing-movil-oscuro.png) |
| Facturas | `/invoices` | [Escritorio](../propuestas/tailadmin-angular-reference/screenshots/operaciones-maia/invoices-escritorio-claro.png) · [Móvil](../propuestas/tailadmin-angular-reference/screenshots/operaciones-maia/invoices-movil-oscuro.png) |
| Detalle de factura | `/single-invoice` | [Escritorio](../propuestas/tailadmin-angular-reference/screenshots/operaciones-maia/single-invoice-escritorio-claro.png) · [Móvil](../propuestas/tailadmin-angular-reference/screenshots/operaciones-maia/single-invoice-movil-oscuro.png) |
| Nueva factura | `/create-invoice` | [Escritorio](../propuestas/tailadmin-angular-reference/screenshots/operaciones-maia/create-invoice-escritorio-claro.png) · [Móvil](../propuestas/tailadmin-angular-reference/screenshots/operaciones-maia/create-invoice-movil-oscuro.png) |
| Transacciones | `/transactions` | [Escritorio](../propuestas/tailadmin-angular-reference/screenshots/operaciones-maia/transactions-escritorio-claro.png) · [Móvil](../propuestas/tailadmin-angular-reference/screenshots/operaciones-maia/transactions-movil-oscuro.png) |
| Detalle de transacción | `/single-transaction` | [Escritorio](../propuestas/tailadmin-angular-reference/screenshots/operaciones-maia/single-transaction-escritorio-claro.png) · [Móvil](../propuestas/tailadmin-angular-reference/screenshots/operaciones-maia/single-transaction-movil-oscuro.png) |

La fecha de vencimiento usa entrada nativa del navegador con valor `YYYY-MM-DD`. Los formularios usan etiquetas, restricciones nativas y mensajes después de validar. La biblioteca conserva las recetas Table, Card, Tabs y Dialog de Spartan. La columna de acciones usa botones y enlaces accesibles de Bigso UI.

## Marcos administrativos

Las seis variantes consumen `BigsoAdminLayoutComponent` y tarjetas Maia. [TailAdmin Layout Three](https://angular-demo.tailadmin.com/layout-three) organiza un índice visible y [TailAdmin Layout Four](https://angular-demo.tailadmin.com/layout-four) añade grupos plegables. Bigso usa Collapsible de Spartan para esa diferencia. La sexta variante inicia con una barra de iconos de 5 rem y usa Tooltip para mostrar las etiquetas al enfocar. [Documentación de Sidebar](https://www.spartan.ng/components/sidebar).

| Ruta | Patrón verificado | Capturas |
|---|---|---|
| `/layout-one` | Menú general, cabecera fija al desplazar el contenido y cuatro secciones de ejemplo. Acceso a comercio desde el menú. | [Escritorio](capturas/marcos-spartan/layout-one-light.png) · [Móvil](capturas/marcos-spartan/layout-one-dark.png) |
| `/layout-two` | Grupos Operaciones y Seguimiento, con acceso al listado de productos. | [Escritorio](capturas/marcos-spartan/layout-two-light.png) · [Móvil](capturas/marcos-spartan/layout-two-dark.png) |
| `/layout-three` | Índice de documentación visible y organizado por secciones, con versión y acceso a los ejemplos. | [Escritorio](capturas/marcos-spartan/layout-three-light.png) · [Móvil](capturas/marcos-spartan/layout-three-dark.png) |
| `/layout-four` | Patrones inicia plegado. Su botón anuncia el estado, habilita los enlaces al expandir y permite llegar a Facturas. | [Escritorio](capturas/marcos-spartan/layout-four-desplegado-light.png) · [Móvil](capturas/marcos-spartan/layout-four-desplegado-dark.png) |
| `/layout-five` | Panel 16:9, panel de dos columnas y otro de ancho completo. Las tres áreas se apilan en móvil y sus enlaces siguen disponibles. | [Escritorio](capturas/marcos-spartan/layout-five-light.png) · [Móvil](capturas/marcos-spartan/layout-five-dark.png) |
| `/layout-six` | Iconos Lucide con nombre accesible, tooltip de foco, enlace activo y expansión con etiquetas. En móvil abre el panel con las etiquetas visibles. | [Escritorio](capturas/marcos-spartan/layout-six-tooltip.png) · [Móvil](capturas/marcos-spartan/layout-six-dark.png) |

Chromium cubrió 12 recorridos de marcos en escritorio claro (1440 × 900) y móvil oscuro (375 × 812) con movimiento reducido. En cada marco móvil se probó apertura, foco inicial, Escape, restauración de foco y navegación. La suite combinada pasó 62 recorridos con `bigso-ui-maia-marcos.tgz` e incluye la portada y la referencia anterior, además del piloto.

### Cierre del sidebar

El sidebar compartido queda verificado en los seis marcos, en las rutas protegidas del piloto con respuestas locales y en una instalación nueva de la plantilla administrativa. En escritorio se confirmó que el panel oculto queda `inert`, que el atajo de Spartan devuelve el foco al botón y que la preferencia se conserva al recargar. La barra compacta mantiene las etiquetas accesibles y un tooltip al enfocar. En móvil se verificó área táctil de al menos 44 × 44 px, apertura, foco inicial, cierre con Escape o al pulsar fuera y retorno de foco. Con movimiento reducido se comprobó que el panel no se anima.

La superficie, texto, acento, separador y foco derivan de los roles de `brand` de [ADR-0021](../decisions/0021-tokens-semanticos-para-sidebar.md). Chromium verificó la misma superficie oscura y el texto secundario del sidebar en los dos temas. Las capturas anteriores muestran el resultado con estos tokens. [Portal](alcance-piloto-spartan.md#resultados-del-10-de-diciembre-de-2026) · [Plantilla](plantilla-admin-independiente.md#verificación-final-del-sidebar).

Pasaron los 14 recorridos de marcos y sidebar, 64 recorridos combinados del frontend, `npm run check`, 40 pruebas de la biblioteca y la ejecución de `scripts/verify-admin-template.mjs` contra la plantilla instalada desde el tarball actualizado. Los artefactos y su integridad se registraron en la [matriz de compatibilidad](../compatibilidad.md).

## Páginas de estado

Las doce vistas se abren desde el grupo **Estados** de la referencia. Los errores, mantenimiento, confirmación y cuenta regresiva usan una página centrada. La página base y los cinco estados vacíos usan el marco de navegación. Todas las acciones operan con datos locales.

| Ruta | Recorrido verificado | Capturas |
|---|---|---|
| `/blank` | Estado vacío y enlace activo en el sidebar. El marco permite volver al resumen. | [Escritorio](capturas/estados-spartan/blank-escritorio-claro.png) · [Móvil](capturas/estados-spartan/blank-movil-oscuro.png) |
| `/error-404` | Código 404 y regreso al resumen mediante el enlace, incluso con Enter. | [Escritorio](capturas/estados-spartan/error-404-escritorio-claro.png) · [Móvil](capturas/estados-spartan/error-404-movil-oscuro.png) |
| `/error-500` | Código 500, mensaje de recuperación y regreso al resumen. | [Escritorio](capturas/estados-spartan/error-500-escritorio-claro.png) · [Móvil](capturas/estados-spartan/error-500-movil-oscuro.png) |
| `/error-503` | Código 503, pausa temporal y regreso al resumen. | [Escritorio](capturas/estados-spartan/error-503-escritorio-claro.png) · [Móvil](capturas/estados-spartan/error-503-movil-oscuro.png) |
| `/coming-soon` | Cuenta regresiva, validación nativa de correo, mensaje accesible y acuse en memoria. | [Escritorio](capturas/estados-spartan/coming-soon-escritorio-claro.png) · [Móvil](capturas/estados-spartan/coming-soon-movil-oscuro.png) |
| `/maintenance` | Mensaje de disponibilidad y regreso al resumen. | [Escritorio](capturas/estados-spartan/maintenance-escritorio-claro.png) · [Móvil](capturas/estados-spartan/maintenance-movil-oscuro.png) |
| `/success` | Resultado de ejemplo y regreso al resumen. | [Escritorio](capturas/estados-spartan/success-escritorio-claro.png) · [Móvil](capturas/estados-spartan/success-movil-oscuro.png) |
| `/empty-state-01` | Crear e importar un registro de muestra. Escape cierra el diálogo y devuelve el foco. | [Escritorio](capturas/estados-spartan/empty-state-01-escritorio-claro.png) · [Móvil](capturas/estados-spartan/empty-state-01-movil-oscuro.png) |
| `/empty-state-02` | Limpiar la búsqueda devuelve el foco al campo y recupera la tabla. | [Escritorio](capturas/estados-spartan/empty-state-02-escritorio-claro.png) · [Móvil](capturas/estados-spartan/empty-state-02-movil-oscuro.png) |
| `/empty-state-03` | Limpiar el filtro de área recupera la tabla, que puede volver a filtrarse. | [Escritorio](capturas/estados-spartan/empty-state-03-escritorio-claro.png) · [Móvil](capturas/estados-spartan/empty-state-03-movil-oscuro.png) |
| `/empty-state-04` | Cancelar devuelve el foco. Agregar un correo válido incorpora un integrante a la vista local. | [Escritorio](capturas/estados-spartan/empty-state-04-escritorio-claro.png) · [Móvil](capturas/estados-spartan/empty-state-04-movil-oscuro.png) |
| `/empty-state-05` | Reconectar muestra disponibilidad. Simular desconexión restablece el aviso. | [Escritorio](capturas/estados-spartan/empty-state-05-escritorio-claro.png) · [Móvil](capturas/estados-spartan/empty-state-05-movil-oscuro.png) |

Las composiciones reutilizan Card, Dialog, Table, Input y Button de Maia y las piezas de enlace, aviso, estado y vacío de `@bigso/ui`. El campo de correo sincroniza el error visible y accesible con `forceInvalid` de Spartan. La importación de ejemplo agrega un registro con el nombre indicado y los formularios conservan sus datos durante la visita. [Acuse de registro](capturas/estados-spartan/coming-soon-confirmacion-movil-oscuro.png) · [Reconexión](capturas/estados-spartan/empty-state-05-disponible-movil-oscuro.png).

Pasaron 26 recorridos de la sección en Chromium con tema claro de escritorio (1440 × 900), tema oscuro móvil (375 × 812) y movimiento reducido. Se probaron el nombre accesible y restauración de foco en los diálogos, las acciones en teclado, el enlace de regreso y el ancho del documento. La regresión combinada pasó 90 recorridos y el consumidor pasó `npm run check` con el mismo tarball local del sidebar.

## Gráficas y mapas

Las siete vistas se abren desde **Gráficas y mapas**. Las gráficas aprovechan la receta Chart de Spartan, las marcas de TanStack Charts 0.16.0 y la paleta de `brand`. Todas ofrecen una descripción accesible y un desglose textual accionable con teclado. [Chart de Spartan](https://www.spartan.ng/components/chart) · [Primitivas polares de TanStack](https://tanstack.com/charts/latest/docs/examples/polar-and-radar).

| Ruta | Composición | Comportamiento verificado | Capturas |
|---|---|---|---|
| `/line-chart` | 5 paneles | Líneas, comparación por canal y áreas. Los valores se abren con teclado. | [Escritorio](capturas/visualizaciones-spartan/line-chart-escritorio-claro.png) · [Móvil](capturas/visualizaciones-spartan/line-chart-movil-oscuro.png) |
| `/bar-chart` | 7 paneles | Barras verticales, agrupadas, apiladas, horizontales y de intervalo. El desglose conserva ambos extremos del intervalo. | [Escritorio](capturas/visualizaciones-spartan/bar-chart-escritorio-claro.png) · [Móvil](capturas/visualizaciones-spartan/bar-chart-movil-oscuro.png) |
| `/pie-chart` | 5 paneles | Gráficas circulares y anillos con categorías visibles, total y valores consultables. | [Escritorio](capturas/visualizaciones-spartan/pie-chart-escritorio-claro.png) · [Móvil](capturas/visualizaciones-spartan/pie-chart-movil-oscuro.png) |
| `/radar-chart` | 3 paneles | Alternar series mantiene fijas las dimensiones y la escala. Hay un mensaje si se ocultan todas. | [Escritorio](capturas/visualizaciones-spartan/radar-chart-escritorio-claro.png) · [Móvil](capturas/visualizaciones-spartan/radar-chart-movil-oscuro.png) |
| `/radial-chart` | 6 paneles | Anillos, semicírculos, arcos y progreso concéntrico con valores textuales. | [Escritorio](capturas/visualizaciones-spartan/radial-chart-escritorio-claro.png) · [Móvil](capturas/visualizaciones-spartan/radial-chart-movil-oscuro.png) |
| `/maps` | 3 paneles | La selección de sede por teclado actualiza el punto y su detalle. | [Escritorio](capturas/visualizaciones-spartan/maps-escritorio-claro.png) · [Móvil](capturas/visualizaciones-spartan/maps-movil-oscuro.png) |
| `/vector-map` | 3 paneles | La selección de región cambia el resaltado y los datos ficticios del mapa. | [Escritorio](capturas/visualizaciones-spartan/vector-map-escritorio-claro.png) · [Móvil](capturas/visualizaciones-spartan/vector-map-movil-oscuro.png) |

Los círculos y anillos usan arcos de TanStack. La versión instalada recibe los ángulos calculados a partir de los valores de origen. En el radar se usan dominios explícitos para conservar la geometría de la serie que permanece visible. La prueba compara su trazado antes y después de ocultar otra serie.

Los mapas son esquemas vectoriales locales de puntos y regiones. La selección se hace con botones de Spartan, que exponen el estado mediante `aria-pressed`; el detalle seleccionado se anuncia en texto. La matriz limita estas vistas a la selección de ubicaciones o regiones y la consulta de datos de muestra.

La revisión usó Chromium en escritorio claro (1440 × 900) y móvil oscuro (375 × 812) con movimiento reducido. Pasaron los 14 recorridos de la sección y 104 en la regresión combinada. Ambos paquetes compilaron, se instaló el tarball en el consumidor, pasaron 40 pruebas de biblioteca y `npm run check` del frontend.

## Planes

La vista `/pricing-tables` compara tres planes de muestra en tarjetas Maia. Las pestañas de Spartan alternan precio mensual y anual mediante clic o teclado. Cada enlace de consulta abre Facturación. Las cifras son datos ficticios de la referencia.

Se verificaron ambos períodos, el estado accesible de la pestaña seleccionada, el destino de consulta y el ancho de la página en Chromium a 1440 × 900 claro y 375 × 900 oscuro, con movimiento reducido. Pasaron los dos recorridos automatizados y la compilación del consumidor. [Escritorio](capturas/planes-spartan/escritorio-claro.png) · [Móvil](capturas/planes-spartan/movil-oscuro.png).

## Preguntas frecuentes

La ruta `/faq` presenta dos grupos con seis respuestas mediante Accordion Maia generado con Spartan CLI 1.10.0 y distribuido por `@bigso/ui`. Pasaron apertura con Enter, cierre con Espacio, estado `aria-expanded`, consulta de respuesta y enlace a Planes en Chromium 1440 × 900 claro y 375 × 900 oscuro con movimiento reducido. Biblioteca y consumidor compilan con el tarball `bigso-ui-maia-faq-v2.tgz`. [Escritorio](capturas/faq-spartan/escritorio.png) · [Móvil](capturas/faq-spartan/movil.png).

La instalación final de Accordion en el checkout del piloto pasó la comprobación de tipos. El consumidor pasó `npm run check` y la regresión combinada de 108 recorridos Chromium. La biblioteca conserva sus 40 pruebas aprobadas. El artefacto y su integridad se registran en la [matriz de compatibilidad](../compatibilidad.md).

## Tareas

Las rutas `/task-list` y `/task-kanban` agrupan tareas por estado en tarjetas Maia. La lista apila los grupos y el tablero presenta tres columnas en escritorio. Ambas permiten completar, mover mediante un selector accesible, buscar por nombre y filtrar por estado. Los datos se mantienen en memoria durante la visita.

Se reutilizan Card, Checkbox, Select y TextField de `@bigso/ui`. Al cambiar de columna el foco vuelve al control nativo de la tarjeta después del render. Si el filtro oculta la tarjeta, vuelve al selector de estado. El estado actualizado se anuncia mediante una región de estado.

Pasaron cuatro recorridos Chromium con tema claro a 1440 × 900 y oscuro a 375 × 900, movimiento reducido, restauración de foco y ancho sin desbordamiento. La compilación del consumidor pasó. [Lista escritorio](capturas/tareas-spartan/false-1440.png) · [Lista móvil](capturas/tareas-spartan/false-375.png) · [Tablero escritorio](capturas/tareas-spartan/true-1440.png) · [Tablero móvil](capturas/tareas-spartan/true-375.png).

## Tablas

Las rutas `/basic-tables` y `/data-tables` consumen `BigsoTableComponent` con encabezados, selección por integrante y estados expresados en texto. La interactiva agrega búsqueda, orden por nombre y paginación de tres registros. Buscar vuelve a la primera página y los extremos deshabilitan el control correspondiente. La selección conserva identificadores de registros.

Pasaron dos recorridos Chromium a 1440 × 900 claro y 375 × 900 oscuro. Cubren selección, siguiente página, límites de paginación, filtrado, orden descendente y ancho del documento. El consumidor compila. [Básica escritorio](capturas/tablas-spartan/basica-1440.png) · [Básica móvil](capturas/tablas-spartan/basica-375.png) · [Interactiva escritorio](capturas/tablas-spartan/interactiva-1440.png) · [Interactiva móvil](capturas/tablas-spartan/interactiva-375.png).

## Archivos

La ruta `/file-manager` muestra uso por categoría, carpetas y tabla de registros ficticios. Reutiliza Card y Progress Maia, Table, TextField y Select de `@bigso/ui`. La búsqueda y el tipo se combinan, y la tabla presenta un mensaje cuando no hay coincidencias.

Pasaron los dos recorridos Chromium en 1440 × 900 claro y 375 × 900 oscuro con movimiento reducido. Se comprobaron categorías, filtro por tipo, búsqueda, vacío y ancho del campo dentro del panel. En móvil la tabla conserva desplazamiento horizontal dentro de su región. La compilación pasó. [Escritorio](capturas/archivos-spartan/escritorio.png) · [Móvil](capturas/archivos-spartan/movil.png).

## Enlaces

La ruta `/links` presenta las variantes primary, secondary, quiet, text y muted de `BigsoLinkComponent`. Todas apuntan al resumen de referencia y conservan semántica de enlace. Pasaron la activación por Enter y el destino de navegación en Chromium a 1440 × 900 claro y 375 × 900 oscuro. La revisión visual confirmó la adaptación al ancho móvil. [Escritorio](capturas/enlaces-spartan/escritorio.png) · [Móvil](capturas/enlaces-spartan/movil.png).

Botones e Insignias comparten el archivo de composición y tienen evidencia propia en la sección siguiente.

## Botones e insignias

Botones presenta variantes primaria, secundaria, ghost y destructiva, tamaño grande, deshabilitado, ocupado, icono Lucide y grupo Maia de acciones. Las activaciones por Enter actualizan un estado visible. Insignias presenta colores semánticos, contorno, formas redondeadas e icono decorativo con texto. La variante destructiva usa el token de texto de error de brand.

Se verificaron ambos tamaños en Chromium, 1440 × 900 claro y 375 × 900 oscuro. Pasaron acciones del grupo, icono, semántica de ocupado, deshabilitado, cuatro insignias y regresión de enlaces. Pasó `npm run check`. [Botones escritorio](capturas/acciones-spartan/buttons-1440.png) · [Botones móvil](capturas/acciones-spartan/buttons-375.png) · [Insignias escritorio](capturas/acciones-spartan/badge-1440.png) · [Insignias móvil](capturas/acciones-spartan/badge-375.png).

## Alertas, progreso y pestañas

Las rutas `/alerts`, `/progress-bar` y `/tabs` consumen Notice, Progress y Tabs de `@bigso/ui`. Alertas muestra información, éxito, advertencia y error con semántica de estado o alerta, además de un enlace operativo a ayuda. Progreso expone cuatro valores desde 0 hasta 100 %. Pestañas muestra las recetas Maia de barra y línea con paneles asociados.

Pasaron recorridos Chromium en 1440 × 900 claro y 375 × 900 oscuro, con movimiento reducido. Se comprobó semántica de alerta, enlace de ayuda, valor accesible de progreso y selección de pestaña con flecha y Enter. La revisión visual confirmó los dos estilos de pestañas en móvil. [Alertas](capturas/feedback-spartan/alerts-1440.png) · [Progreso móvil](capturas/feedback-spartan/progress-375.png) · [Pestañas móvil](capturas/feedback-spartan/tabs-375.png).

## Carrusel

La ruta `/carousel` usa Carousel Maia de Spartan y Embla distribuidos por `@bigso/ui`. Presenta tres guías con controles anterior/siguiente, indicador textual de posición y nombres accesibles por diapositiva. Los extremos deshabilitan su control. La muestra tiene transición instantánea.

Pasaron dos recorridos Chromium en 1440 × 900 claro y 375 × 900 oscuro con movimiento reducido. Se comprobaron avance con clic, avance con flecha derecha, retroceso, indicador y extremos. La revisión visual confirmó que el contenido cabe en móvil. [Escritorio](capturas/carrusel-spartan/escritorio.png) · [Móvil](capturas/carrusel-spartan/movil.png).

## Notificaciones

La ruta `/notifications` compone avisos compartidos y botones Maia para confirmar una revisión, descartar avisos y restablecer los ejemplos. Cada resultado se anuncia en una región de estado. Al retirar el aviso, el foco se traslada a Restablecer ejemplos.

Pasaron `npm run check` y dos recorridos Chromium en 1440 × 900 claro y 375 × 900 oscuro con movimiento reducido. Se comprobaron confirmación con Enter, descarte, restablecimiento, foco y ancho móvil. [Escritorio](capturas/notificaciones-spartan/escritorio.png) · [Móvil](capturas/notificaciones-spartan/movil.png).

## Listas y carga

Las rutas `/list` y `/spinners` presentan lista ordenada, lista seleccionable por teclado, tres tamaños de Spinner Maia y una operación de muestra con inicio, estado ocupado y finalización. El indicador de Spartan se distribuye mediante `HlmSpinnerImports` de `@bigso/ui`. Conserva Ng Icons 32.0.0 con `lucideLoader`, nombre accesible y `motion-safe:animate-spin`.

Pasaron `npm run check` y dos pruebas Chromium en escritorio claro de 1440 × 900 y móvil oscuro de 375 × 900. Se verificaron selección por Espacio, anuncio de selección, `aria-busy`, finalización, ausencia de desplazamiento horizontal y animación detenida con movimiento reducido. [Listas escritorio](capturas/listas-carga-spartan/list-1440.png) · [Listas móvil](capturas/listas-carga-spartan/list-375.png) · [Carga escritorio](capturas/listas-carga-spartan/loading-1440.png) · [Carga móvil](capturas/listas-carga-spartan/loading-375.png).

## Diálogos

`/dialogs` presenta información, formulario, éxito, acción destructiva y contenido amplio con Dialog Maia de `@bigso/ui`. El formulario exige nombre y guarda en memoria. Las demás confirmaciones anuncian un resultado local. Se conserva el comportamiento Brain para foco, Escape y cierre. Se aplicaron los criterios de nombres y gestión de foco de Modern Web Guidance sin reemplazar la primitiva Spartan aprobada.

Pasaron el chequeo completo del consumidor y dos recorridos Chromium en 1440 × 900 claro y 375 × 900 oscuro con movimiento reducido. Se comprobó entrada de foco, Escape y retorno al disparador en las cinco variantes, deshabilitado del formulario vacío, guardado y cuatro confirmaciones. Se revisó la captura móvil del diálogo amplio. [Escritorio](capturas/dialogos-spartan/vista-completa-1440.png) · [Móvil](capturas/dialogos-spartan/vista-completa-375.png).

## Acceso de demostración

Las cuatro rutas de acceso presentan inicio de sesión, registro con consentimiento, recuperación y código numérico de seis dígitos. Usan Text Field, Checkbox, Link, Input, Button y Card distribuidos por `@bigso/ui`. Validan datos ficticios en memoria, permiten mostrar contraseña y anuncian resultados. Recuperación no envía correo. Estas rutas de referencia no alteran autenticación real.

Pasaron el chequeo del consumidor y dos recorridos Chromium que cubren las cuatro rutas en 1440 × 900 claro y 375 × 900 oscuro. Se comprobó error al enviar vacío, corrección, contraseña visible por Enter, consentimiento con Espacio, filtrado numérico y confirmación local. La revisión visual confirmó registro móvil. [Inicio](capturas/acceso-spartan/signin-1440.png) · [Registro móvil](capturas/acceso-spartan/signup-375.png) · [Recuperación](capturas/acceso-spartan/reset-password-1440.png) · [Código móvil](capturas/acceso-spartan/two-step-verification-375.png).

## Puntos de continuación

- Extender recetas y composiciones por la matriz. Cada ruta requiere su propio resultado observable y evidencia.
- El [piloto](alcance-piloto-spartan.md) y la [plantilla administrativa](plantilla-admin-independiente.md) tienen evidencia separada de consumo.
- Completar revisión clara y oscura, teclado y móvil. Registrar por ruta y por componente los resultados que permiten cerrar la entrega única.
