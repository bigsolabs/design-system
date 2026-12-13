# Matriz de cobertura Bigso, Spartan y TailAdmin

**Inventario histórico desde el 2026-12-11. Las verificaciones registradas no acreditan P0 ni Luma. El alcance vigente está en [catálogo P0](catalogo-p0.md).**

Alcance aprobado en el [objetivo](propuestas/objetivo-bigso-spartan-tailadmin.md) y el [ADR-0028](decisions/0028-alcance-de-referencia-spartan-tailadmin.md). Los nombres y recorridos son la especificación de la demo Bigso. La observación de partida está en el [inventario](propuestas/tailadmin-angular-reference/inventario-vistas.md). La receta de cada fila debe contrastarse con la versión instalada al implementarla. El derecho de acceso, los servicios y los datos de producción pertenecen al producto.

Cada destino se montará debajo de `/design-system/referencia`, usando el sufijo de origen. Los seis layouts se inspeccionaron en TailAdmin a 1440×900. Sus contenedores centrales son esqueletos sin texto y la variación se aprecia en el marco o en la grilla. Los recorridos figuran como **por verificar** hasta contar con demo, evidencia en escritorio y móvil y comprobación de los estados que apliquen. Las pantallas con formularios o datos usan ejemplos locales.

| Origen | Vista Bigso | Composición | Recorrido de aceptación | Base candidata | Evidencia |
|---|---|---|---|---|---|
| `/` | Resumen de comercio | Indicadores, ventas y objetivo, demografía y pedidos | Cambiar período y filtrar pedidos | Card, Chart, Tabs, Progress, Table, TextField | Verificada en escritorio claro y móvil oscuro. [Evidencia](verificaciones/referencia-spartan-maia.md#resumen-de-comercio) |
| `/analytics` | Analítica web | Cuatro métricas, tendencia, adquisición, dispositivo y páginas | Cambiar período | Card, Chart, Tabs, Table | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#dashboards) |
| `/marketing` | Marketing | Indicadores, tráfico, campañas y fuentes | Cambiar intervalo de tráfico | Card, Chart, Tabs, Table | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#dashboards) |
| `/crm` | CRM | Indicadores, estadísticas, embudo y tabla de oportunidades | Cambiar intervalo y seleccionar filas | Chart, Table, Checkbox | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#dashboards) |
| `/stocks` | Mercados | Carrusel de cotizaciones, cartera y posiciones | Avanzar carrusel y seleccionar período | Carousel, Chart, Tabs | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#dashboards) |
| `/saas` | Suscripciones | Métricas, retención, clientes y ventas | Cambiar período y filtrar lista | Card, Chart, Tabs, Table | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#dashboards) |
| `/logistics` | Logística | KPIs, gráfico, mapa y envíos | Alternar categoría de envíos | Chart, Tabs, Table, mapa esquemático | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#dashboards) |
| `/ai` | Uso de IA | Indicadores, consumo, ingresos y lista de usuarios | Cambiar período | Card, Chart, Tabs, Table | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#dashboards) |
| `/sales` | Ventas | Indicadores, tendencias y desgloses con tablas | Cambiar período y filtrar registros | Card, Chart, Tabs, Table | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#dashboards) |
| `/finance` | Finanzas | Saldo, movimientos y comparativo de ingresos | Cambiar mes o moneda de ejemplo | Select, Chart, Table | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#dashboards) |
| `/hr` | Personas | Indicadores, equipo y resumen de reuniones | Cambiar período y abrir formulario local | Tabs, Card, Dialog, TextField | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#dashboards) |
| `/ai-chat/text` | Conversación de texto | Historial lateral, conversación y compositor | Seleccionar conversación y agregar borrador local | Sidebar, Message, Textarea | Por verificar |
| `/ai-chat/img` | Conversación de imágenes | Historial, resultado con aspecto fijo y compositor | Cambiar tamaño o relación de aspecto de muestra | Aspect Ratio, Select, Textarea | Por verificar |
| `/ai-chat/code` | Conversación de código | Historial, bloque de código y compositor | Copiar muestra de código | Code Block, Textarea | Por verificar |
| `/ai-chat/video` | Conversación de video | Historial, tarjeta multimedia y compositor | Elegir formato local y reproducir muestra si existe | Aspect Ratio, Select | Por verificar |
| `/ai-settings` | Preferencias de IA | Perfil y secciones de seguridad | Editar y guardar preferencia en memoria | Field, Input, Switch | Por verificar |
| `/products-list` | Listado de productos | Cabecera de acciones, filtros y tabla | Buscar, filtrar y abrir detalle de fila | Table, TextField, Select, Dialog | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#operaciones-de-comercio) |
| `/add-product` | Ficha de producto | Descripción, precio, existencias y medios | Validar campos y previsualizar cambios | TextField, Select, Input, Card | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#operaciones-de-comercio) |
| `/billing` | Facturación | Plan, uso, forma de pago e historial | Abrir información del plan de muestra | Card, Progress, Table, Dialog | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#operaciones-de-comercio) |
| `/invoices` | Facturas | Resumen, pestañas de estado, filtros y tabla | Filtrar por estado y abrir factura | Tabs, Table, Badge | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#operaciones-de-comercio) |
| `/single-invoice` | Detalle de factura | Datos del emisor y receptor, líneas y totales | Navegar al listado | Table, Card y ruta de navegación | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#operaciones-de-comercio) |
| `/create-invoice` | Nueva factura | Datos, plazos, renglones y total | Agregar y quitar líneas, recalcular total | TextField nativo de fecha, Table, Button | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#operaciones-de-comercio) |
| `/transactions` | Transacciones | Filtro de período y tabla con selección | Filtrar y seleccionar filas | Table con selección, Checkbox, Select | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#operaciones-de-comercio) |
| `/single-transaction` | Detalle de transacción | Estado, productos, totales y datos del cliente | Consultar resumen y regresar al listado | Card, Badge, Table | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#operaciones-de-comercio) |
| `/calendar` | Agenda | Grilla mensual y acciones de eventos | Cambiar mes y editar evento en memoria | Calendar, Dialog, Field | Por verificar |
| `/profile` | Perfil | Identidad, datos básicos, dirección y seguridad | Editar campos locales preservando menú compartido | Avatar, Card, Dialog | Por verificar |
| `/task-list` | Tareas en lista | Filtros y grupos por estado | Marcar completada y filtrar | Tabs, Checkbox, Item | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#tareas) |
| `/task-kanban` | Tablero de tareas | Columnas por estado y tarjetas | Mover tarea mediante selector accesible | Card, Select | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#tareas) |
| `/form-elements` | Controles de formulario | Muestrario de campos y estados | Editar y recorrer por teclado | Field, Input, Select, Checkbox, Radio Group, Switch | Por verificar |
| `/form-layout` | Composiciones de formulario | Ejemplos básicos, con iconos y por secciones | Validar y confirmar en memoria | Field, Input Group, Textarea, Button | Por verificar |
| `/basic-tables` | Tablas de lectura | Variantes con equipo, estado y selección | Seleccionar en variante con casillas | Table, Avatar, Badge, Checkbox | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#tablas) |
| `/data-tables` | Tablas interactivas | Tablas con orden, filtros y páginas | Buscar, ordenar y paginar | Data Table, Pagination | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#tablas) |
| `/file-manager` | Archivos | Uso por categoría, carpetas y tabla | Filtrar por tipo con datos locales | Card, Progress, Data Table | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#archivos) |
| `/pricing-tables` | Planes | Tarjetas comparables y precios por período | Alternar mes y año | Card, Tabs, Badge | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#planes) |
| `/faq` | Preguntas frecuentes | Agrupaciones con paneles de respuesta | Expandir y cerrar con teclado | Accordion | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#preguntas-frecuentes) |
| `/api-keys` | Credenciales de muestra | Tabla, estado y diálogo de creación | Cambiar estado o crear entrada ficticia | Table, Switch, Dialog | Por verificar |
| `/integrations` | Integraciones de muestra | Cuadrícula de servicios y detalles | Abrir detalles y alternar estado local | Card, Switch, Dialog | Por verificar |
| `/blank` | Página base | Marco de aplicación, encabezado y área vacía | Navegar por el shell | Sidebar, Breadcrumb | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#páginas-de-estado) |
| `/error-404` | Página no encontrada | Página centrada y regreso | Volver a la referencia | Empty, Button | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#páginas-de-estado) |
| `/error-500` | Error interno | Página centrada y recuperación | Volver a la referencia | Empty, Button | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#páginas-de-estado) |
| `/error-503` | Servicio no disponible | Página centrada y recuperación | Volver a la referencia | Empty, Button | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#páginas-de-estado) |
| `/coming-soon` | Próximamente | Página centrada, cuenta regresiva y aviso | Validar correo y mostrar acuse local | Field, Input, Alert | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#páginas-de-estado) |
| `/maintenance` | Mantenimiento | Mensaje de disponibilidad y retorno | Volver a la referencia | Empty, Button | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#páginas-de-estado) |
| `/success` | Confirmación | Mensaje centrado y acción de salida | Volver a la referencia | Empty, Button | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#páginas-de-estado) |
| `/layout-one` | Marco de administración | Sidebar fijo con menú general, cabecera sticky y cuatro huecos de métricas | Navegar y abrir sidebar móvil | Sidebar, Sheet | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#marcos-administrativos) |
| `/layout-two` | Marco de áreas operativas | Sidebar neutro con grupos operativos, cabecera sticky y grilla de cuatro tarjetas | Navegar y abrir sidebar móvil | Sidebar, Sheet | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#marcos-administrativos) |
| `/layout-three` | Marco de documentación | Sidebar fijo de documentación con versión, cabecera sticky con acceso inicial y grilla de tarjetas | Navegar y abrir sidebar móvil | Sidebar, Sheet | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#marcos-administrativos) |
| `/layout-four` | Marco alternativo de documentación | Índice documental con grupos plegables y grilla de cuatro tarjetas | Expandir Patrones, seguir el enlace y abrir sidebar móvil | Sidebar, Collapsible, Sheet | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#marcos-administrativos) |
| `/layout-five` | Marco documental con panel amplio | Sidebar documental, un panel 16:9 y otro de doble ancho, seguido de panel de ancho completo | Navegar entre secciones | Sidebar, Card | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#marcos-administrativos) |
| `/layout-six` | Marco con barra lateral de iconos | Sidebar de 92 px en el demo de escritorio, cabecera sticky y grilla de cuatro tarjetas | Navegar y mostrar etiquetas accesibles en modo compacto | Sidebar, Tooltip, Sheet | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#marcos-administrativos) |
| `/empty-state-01` | Sin proyectos | Mensaje centrado con acciones de inicio | Abrir ejemplo de creación o importación | Empty, Dialog | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#páginas-de-estado) |
| `/empty-state-02` | Búsqueda vacía | Estado vacío dentro de panel | Limpiar filtros | Empty, Button | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#páginas-de-estado) |
| `/empty-state-03` | Sin coincidencias | Segunda composición de estado filtrado | Limpiar filtros | Empty, Button | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#páginas-de-estado) |
| `/empty-state-04` | Sin integrantes | Mensaje para iniciar un equipo | Abrir formulario de ejemplo | Empty, Dialog | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#páginas-de-estado) |
| `/empty-state-05` | Sin conexión | Mensaje de reconexión | Alternar a estado disponible local | Empty, Button | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#páginas-de-estado) |
| `/chat` | Mensajería | Columna de conversaciones y área de diálogo | Cambiar conversación y registrar mensaje local | Item, Message, Textarea | Por verificar |
| `/support-tickets` | Bandeja de soporte | Métricas, estados, filtros y tabla | Filtrar y abrir ticket | Tabs, Data Table, Badge | Por verificar |
| `/support-ticket-reply` | Detalle de soporte | Hilo, panel de metadatos y respuesta | Añadir respuesta en memoria | Message, Card, Textarea | Por verificar |
| `/inbox` | Correo | Navegación de bandejas y lista | Cambiar bandeja y abrir mensaje | Sidebar, Item, Badge | Por verificar |
| `/inbox-details` | Detalle de correo | Bandejas, mensaje y acciones | Volver a bandeja y abrir borrador | Sidebar, Card, Dialog | Por verificar |
| `/line-chart` | Gráficas de tendencias | Variantes en paneles | Consultar datos y leyenda cuando aplique | Chart, Card | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#gráficas-y-mapas) |
| `/bar-chart` | Gráficas de barras | Variantes en paneles | Consultar datos y leyenda cuando aplique | Chart, Card | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#gráficas-y-mapas) |
| `/pie-chart` | Gráficas de distribución | Variantes con totales y leyendas | Consultar categorías y datos | Chart, Card | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#gráficas-y-mapas) |
| `/radar-chart` | Gráficas de radar | Paneles de comparación multivariable | Alternar series donde la receta lo permita | Chart, Card | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#gráficas-y-mapas) |
| `/radial-chart` | Gráficas radiales | Paneles de progreso y totales | Consultar desglose accesible | Chart, Progress | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#gráficas-y-mapas) |
| `/maps` | Mapas de ubicaciones | Panel de mapa y ubicaciones | Seleccionar ubicación en muestra local | Card, Button, mapa estático | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#gráficas-y-mapas) |
| `/vector-map` | Tráfico geográfico | Mapa esquemático y leyenda | Seleccionar región y consultar datos locales | Card, Button, mapa estático | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#gráficas-y-mapas) |
| `/alerts` | Alertas | Variantes de mensajes por intención | Leer estado y seguir enlace si se incluye | Alert | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#alertas-progreso-y-pestañas) |
| `/avatars` | Avatares | Tamaños, grupo y presencia | Mostrar respaldo con iniciales | Avatar | Por verificar |
| `/badge` | Insignias | Variantes de color, forma e iconos | Conservar significado también en texto | Badge | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#botones-e-insignias) |
| `/breadcrumb` | Migas de navegación | Variantes simples y con colapso | Seguir enlaces y abrir opciones colapsadas | Breadcrumb, Dropdown Menu | Por verificar |
| `/buttons` | Botones | Variantes, tamaños, iconos y grupo | Activar muestra y recorrer con teclado | Button, Button Group | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#botones-e-insignias) |
| `/cards` | Tarjetas | Superficies verticales y horizontales | Activar enlace de ejemplo | Card, Aspect Ratio | Por verificar |
| `/carousel` | Carrusel | Diapositivas con controles e indicadores | Avanzar y retroceder | Carousel | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#carrusel) |
| `/dropdowns` | Menús desplegables | Básico, iconos, submenú y casillas | Abrir, seleccionar y cerrar con teclado | Dropdown Menu | Por verificar |
| `/images` | Imágenes | Imagen principal y grillas | Adaptar tamaño a viewport | Aspect Ratio | Por verificar |
| `/links` | Enlaces | Variantes de énfasis y subrayado | Navegar a destinos de referencia | Button tipo enlace o enlace semántico | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#enlaces) |
| `/list` | Listas | Listas ordenadas y controles en filas | Seleccionar en las listas interactivas | Item, Checkbox | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#listas-y-carga) |
| `/dialogs` | Diálogos | Estándar, formulario, éxito, destructivo y completo | Abrir y cerrar, restaurar foco | Dialog, Alert Dialog | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#diálogos) |
| `/notifications` | Notificaciones | Mensajes con acciones y avisos | Descartar y confirmar acción local | Alert, Sonner | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#notificaciones) |
| `/pagination` | Paginación | Controles con texto, icono y elipsis | Cambiar página y respetar extremos | Pagination | Por verificar |
| `/popovers` | Popovers | Posiciones y variantes con acciones | Abrir y cerrar mediante controles | Popover | Por verificar |
| `/progress-bar` | Barras de progreso | Variantes con y sin etiqueta | Exponer avance de muestras | Progress | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#alertas-progreso-y-pestañas) |
| `/ribbons` | Distintivos en tarjetas | Etiqueta de esquina y formas | Conservar significado visible y textual | Badge, Card | Por verificar |
| `/spinners` | Carga | Indicadores y botón ocupado | Mostrar estado ocupado de muestra | Spinner, Button | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#listas-y-carga) |
| `/tabs` | Pestañas | Variantes de barra y línea | Cambiar panel por teclado | Tabs | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#alertas-progreso-y-pestañas) |
| `/tooltips` | Ayudas | Posiciones alrededor del disparador | Mostrar ayuda en foco o puntero | Tooltip | Por verificar |
| `/videos` | Videos | Variantes de relación de aspecto | Reproducir muestra cuando esté disponible | Aspect Ratio, controles nativos | Por verificar |
| `/signin` | Inicio de sesión | Formulario central y panel de marca | Validar campos y mostrar contraseña | Field, Input Group, Button | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#acceso-de-demostración) |
| `/signup` | Registro | Campos de cuenta, consentimiento y panel de marca | Validar campos y mostrar contraseña | Field, Checkbox, Input Group | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#acceso-de-demostración) |
| `/reset-password` | Recuperación | Formulario de correo y enlace de retorno | Validar correo y mostrar acuse simulado | Field, Alert | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#acceso-de-demostración) |
| `/two-step-verification` | Código de verificación | Entrada de seis dígitos y acción principal | Controlar entrada y validar localmente | Input OTP, Button | Verificada. [Evidencia](verificaciones/referencia-spartan-maia.md#acceso-de-demostración) |
