# Fichas P0 — convenios y patrones

Estas 20 fichas completan la descripción documental del [catálogo exacto](catalogo-p0.md). Son contratos de composición o pautas, no nuevos componentes ni exports. Las definiciones aceptadas siguen en ADR-0031/0032 y el catálogo; la [especificación original](propuestas/bigso-ui-master-specification-v0.1.0-original.md) aporta la descripción inicial de LP01–LP08 y P01–P16, subordinada a las decisiones posteriores. No se incorpora código externo ni se afirma una versión o licencia de referencia externa auditada por estas fichas.

**Campos comunes por ficha.** API: composición con los elementos nombrados, sin clase, import ni variantes adicionales prometidas. Accesibilidad: conservar orden de lectura y nombres, foco visible, teclado, contraste y movimiento reducido según corresponda; cada caso necesita verificación por contexto. Responsive: conservar contenido y acciones, evitando overflow global; la tabla puede tener scroll local etiquetado. Tokens: roles y escala vigentes de `brand`/adaptador Luma, sin valores visuales nuevos. Estado de ciclo de vida: **Piloto**. La cobertura demostrada corresponde al caso enlazado por ID.

**Evidencia y límites comunes.** La [matriz por ID](verificaciones/evidencia-catalogo-p0.md) registra los casos comprobados en el ejemplo de producción y sus límites. Gallery permanece como convenio documental fuera de la composición CRUD L03.

<a id="lp01"></a>
## LP01 — Stack

- **Propósito y uso:** Ordenar contenido en flujo vertical. Ejemplo documental: Etiqueta y ayuda de un formulario.
- **No uso:** Simular una secuencia visual que contradiga el orden DOM.
- **Anatomía / API:** Contenedor, elementos y separación vertical; el orden de lectura sigue al DOM. Es una composición, sin export propio.
- **Variantes, estados y respuesta:** Sin variantes obligatorias; conserva legibilidad cuando crece el texto.
- **Accesibilidad y tokens:** aplicar los campos comunes; Separación semántica, sin valores corporativos literales.
- **Procedencia y verificación:** catálogo P0 y especificación original. [Caso y alcance para LP01](verificaciones/evidencia-catalogo-p0.md#lp01).

<a id="lp02"></a>
## LP02 — Split

- **Propósito y uso:** Distribuir dos regiones de ancho flexible y natural o acotado. Ejemplo documental: Contenido principal y acción auxiliar.
- **No uso:** Imponer dos columnas cuando no caben.
- **Anatomía / API:** Región flexible y región auxiliar; se apilan al no caber. Es una composición, sin export propio.
- **Variantes, estados y respuesta:** Alineación horizontal cuando cabe y vertical si falta espacio.
- **Accesibilidad y tokens:** aplicar los campos comunes; Separación y superficies semánticas existentes.
- **Procedencia y verificación:** catálogo P0 y especificación original. [Caso y alcance para LP02](verificaciones/evidencia-catalogo-p0.md#lp02).

<a id="lp03"></a>
## LP03 — Grid

- **Propósito y uso:** Organizar elementos en columnas explícitas. Ejemplo documental: Campos relacionados en cuadrícula.
- **No uso:** Suponer igual número de columnas en todos los anchos.
- **Anatomía / API:** Contenedor de cuadrícula y elementos; `minmax(0,1fr)` cuando corresponda. Es una composición, sin export propio.
- **Variantes, estados y respuesta:** Columnas adaptables al espacio disponible sin desborde global.
- **Accesibilidad y tokens:** aplicar los campos comunes; Separación semántica existente.
- **Procedencia y verificación:** catálogo P0 y especificación original. [Caso y alcance para LP03](verificaciones/evidencia-catalogo-p0.md#lp03).

<a id="lp04"></a>
## LP04 — Gallery

- **Propósito y uso:** Distribuir tarjetas en columnas por espacio disponible. Ejemplo documental: Varias tarjetas de la misma colección.
- **No uso:** Cambiar significado u orden de lectura mediante CSS.
- **Anatomía / API:** Contenedor, tarjetas y anchura mínima contextual. Es una composición, sin export propio.
- **Variantes, estados y respuesta:** Ajuste automático y salto de línea al faltar espacio.
- **Accesibilidad y tokens:** aplicar los campos comunes; Separación y superficie semánticas.
- **Procedencia y verificación:** catálogo P0 y especificación original. [Caso y alcance para LP04](verificaciones/evidencia-catalogo-p0.md#lp04).

<a id="lp05"></a>
## LP05 — Center

- **Propósito y uso:** Centrar una región con ancho máximo y relleno. Ejemplo documental: Formulario contenido.
- **No uso:** Centrar a costa de recortar contenido o foco.
- **Anatomía / API:** Contenedor, límite de ancho y relleno. Es una composición, sin export propio.
- **Variantes, estados y respuesta:** Márgenes flexibles y reducción al ancho disponible.
- **Accesibilidad y tokens:** aplicar los campos comunes; Separación semántica existente.
- **Procedencia y verificación:** catálogo P0 y especificación original. [Caso y alcance para LP05](verificaciones/evidencia-catalogo-p0.md#lp05).

<a id="lp06"></a>
## LP06 — Cluster

- **Propósito y uso:** Agrupar elementos inline con salto y separación. Ejemplo documental: Grupo de acciones.
- **No uso:** Ocultar acciones necesarias al estrechar.
- **Anatomía / API:** Contenedor, elementos y separación en ambas direcciones. Es una composición, sin export propio.
- **Variantes, estados y respuesta:** Envuelve elementos cuando no caben.
- **Accesibilidad y tokens:** aplicar los campos comunes; Separación semántica existente.
- **Procedencia y verificación:** catálogo P0 y especificación original. [Caso y alcance para LP06](verificaciones/evidencia-catalogo-p0.md#lp06).

<a id="lp07"></a>
## LP07 — Container

- **Propósito y uso:** Definir ancho y relleno de página. Ejemplo documental: Área de contenido administrativo.
- **No uso:** Crear una nueva escala corporativa de anchos.
- **Anatomía / API:** Región de página con ancho full o constrained y relleno. Es una composición, sin export propio.
- **Variantes, estados y respuesta:** El ancho disponible cambia con el viewport.
- **Accesibilidad y tokens:** aplicar los campos comunes; Separación semántica existente.
- **Procedencia y verificación:** catálogo P0 y especificación original. [Caso y alcance para LP07](verificaciones/evidencia-catalogo-p0.md#lp07).

<a id="lp08"></a>
## LP08 — Level

- **Propósito y uso:** Distribuir elementos horizontalmente con envoltura. Ejemplo documental: Título y acción en encabezado.
- **No uso:** Separar visualmente controles que deben leerse juntos.
- **Anatomía / API:** Regiones alineadas y separadas, con wrap. Es una composición, sin export propio.
- **Variantes, estados y respuesta:** Envuelve regiones cuando falta espacio.
- **Accesibilidad y tokens:** aplicar los campos comunes; Separación semántica existente.
- **Procedencia y verificación:** catálogo P0 y especificación original. [Caso y alcance para LP08](verificaciones/evidencia-catalogo-p0.md#lp08).

<a id="p01"></a>
## P01 — Navigation

- **Propósito y uso:** Permitir navegación global y local comprensible. Ejemplo documental: Shell con navegación activa y breadcrumb jerárquico.
- **No uso:** Duplicar navegación local y tabs sin necesidad.
- **Anatomía / API:** L01/B01, enlaces C35 y breadcrumb C24. Es una composición, sin export propio.
- **Variantes, estados y respuesta:** Escritorio expandido o colapsado; overlay móvil bajo 1024 px.
- **Accesibilidad y tokens:** aplicar los campos comunes; Tokens semánticos de navegación y foco.
- **Procedencia y verificación:** catálogo P0 y especificación original. [Caso y alcance para P01](verificaciones/evidencia-catalogo-p0.md#p01).

<a id="p02"></a>
## P02 — Filtering

- **Propósito y uso:** Acotar resultados y permitir eliminar filtros. Ejemplo documental: Estado y búsqueda en B04.
- **No uso:** Filtrar solo la página y presentarlo como conjunto completo.
- **Anatomía / API:** Filtro controlado, total, limpiar y B05. Es una composición, sin export propio.
- **Variantes, estados y respuesta:** Todos/activo/inactivo, filtros limpios y cero resultados.
- **Accesibilidad y tokens:** aplicar los campos comunes; Campos, acciones y feedback semánticos.
- **Procedencia y verificación:** catálogo P0 y especificación original. [Caso y alcance para P02](verificaciones/evidencia-catalogo-p0.md#p02).

<a id="p03"></a>
## P03 — Search

- **Propósito y uso:** Buscar sobre un alcance claro. Ejemplo documental: Nombre o correo del conjunto completo.
- **No uso:** Usar placeholder como única etiqueta.
- **Anatomía / API:** Campo etiquetado, envío, resultado y limpieza. Es una composición, sin export propio.
- **Variantes, estados y respuesta:** Búsqueda por submit y cero resultados; sin prometer debounce.
- **Accesibilidad y tokens:** aplicar los campos comunes; Campos, foco y feedback semánticos.
- **Procedencia y verificación:** catálogo P0 y especificación original. [Caso y alcance para P03](verificaciones/evidencia-catalogo-p0.md#p03).

<a id="p04"></a>
## P04 — CRUD

- **Propósito y uso:** Gestionar datos ficticios con operaciones acotadas. Ejemplo documental: Crear, consultar, editar y eliminar cliente.
- **No uso:** Añadir selección masiva o persistencia remota al corte.
- **Anatomía / API:** L03, B03–B08 y diálogos C17. Es una composición, sin export propio.
- **Variantes, estados y respuesta:** Lista, detalle, edición, confirmación y cancelación.
- **Accesibilidad y tokens:** aplicar los campos comunes; Superficies, controles y feedback semánticos.
- **Procedencia y verificación:** catálogo P0 y especificación original. [Caso y alcance para P04](verificaciones/evidencia-catalogo-p0.md#p04).

<a id="p05"></a>
## P05 — Forms

- **Propósito y uso:** Solicitar datos con validación comprensible. Ejemplo documental: Nombre y correo obligatorios; nota opcional.
- **No uso:** Mostrar errores antes de interacción o envío.
- **Anatomía / API:** C03–C07, etiquetas, ayuda y errores asociados. Es una composición, sin export propio.
- **Variantes, estados y respuesta:** Válido, inválido, disabled y readonly cuando aplique.
- **Accesibilidad y tokens:** aplicar los campos comunes; Campos, error y foco semánticos.
- **Procedencia y verificación:** catálogo P0 y especificación original. [Caso y alcance para P05](verificaciones/evidencia-catalogo-p0.md#p05).

<a id="p07"></a>
## P07 — Confirmation

- **Propósito y uso:** Confirmar una acción destructiva con consecuencia clara. Ejemplo documental: Eliminar un cliente.
- **No uso:** Usar confirmación para cada interacción inocua.
- **Anatomía / API:** C17, descripción, acción destructiva y cancelación. Es una composición, sin export propio.
- **Variantes, estados y respuesta:** Abrir, cancelar y confirmar; foco inicial en acción segura.
- **Accesibilidad y tokens:** aplicar los campos comunes; Superficie, foco y error semánticos.
- **Procedencia y verificación:** catálogo P0 y especificación original. [Caso y alcance para P07](verificaciones/evidencia-catalogo-p0.md#p07).

<a id="p08"></a>
## P08 — Feedback

- **Propósito y uso:** Distinguir el resultado o estado de una operación. Ejemplo documental: Carga, error con reintento, vacío y éxito.
- **No uso:** Usar un aviso efímero como único canal crítico.
- **Anatomía / API:** B06–B08, C27 y mensaje de resultado. Es una composición, sin export propio.
- **Variantes, estados y respuesta:** Carga, vacío, error/reintento y éxito.
- **Accesibilidad y tokens:** aplicar los campos comunes; Roles semánticos de feedback.
- **Procedencia y verificación:** catálogo P0 y especificación original. [Caso y alcance para P08](verificaciones/evidencia-catalogo-p0.md#p08).

<a id="p10"></a>
## P10 — Responsive

- **Propósito y uso:** Mantener disponible la tarea al cambiar espacio. Ejemplo documental: Shell y colección entre 375 y 1440 px.
- **No uso:** Ocultar una acción esencial solo por ancho.
- **Anatomía / API:** L01/L03, wrap y scroll local etiquetado en tabla. Es una composición, sin export propio.
- **Variantes, estados y respuesta:** Overlay bajo 1024 px; escritorio desde 1024 px.
- **Accesibilidad y tokens:** aplicar los campos comunes; Separación y superficies semánticas.
- **Procedencia y verificación:** catálogo P0 y especificación original. [Caso y alcance para P10](verificaciones/evidencia-catalogo-p0.md#p10).

<a id="p13"></a>
## P13 — Data presentation

- **Propósito y uso:** Presentar información comprensible y bien identificada. Ejemplo documental: Tabla con encabezados, correo y estado.
- **No uso:** Confundir cero con dato ausente o usar color como único significado.
- **Anatomía / API:** C26/B05, caption, columnas y celdas. Es una composición, sin export propio.
- **Variantes, estados y respuesta:** Orden ascendente/descendente, cero resultados y valores presentes.
- **Accesibilidad y tokens:** aplicar los campos comunes; Texto, borde y feedback semánticos.
- **Procedencia y verificación:** catálogo P0 y especificación original. [Caso y alcance para P13](verificaciones/evidencia-catalogo-p0.md#p13).

<a id="p14"></a>
## P14 — Accessibility

- **Propósito y uso:** Permitir uso por teclado y tecnologías de asistencia. Ejemplo documental: Controles etiquetados y foco visible.
- **No uso:** Considerar una prueba automática certificado completo.
- **Anatomía / API:** Nombres, semántica, foco, contraste, targets y movimiento reducido. Es una composición, sin export propio.
- **Variantes, estados y respuesta:** Claro/oscuro y estados interactivos aplicables.
- **Accesibilidad y tokens:** aplicar los campos comunes; Foco y colores semánticos del contrato.
- **Procedencia y verificación:** catálogo P0 y especificación original. [Caso y alcance para P14](verificaciones/evidencia-catalogo-p0.md#p14).

<a id="p15"></a>
## P15 — Overlays

- **Propósito y uso:** Presentar tareas acotadas y confirmaciones. Ejemplo documental: Formulario y confirmación C17.
- **No uso:** Abrir un modal sin una necesidad de interrupción.
- **Anatomía / API:** Disparador, diálogo con título y descripción, cierre y retorno. Es una composición, sin export propio.
- **Variantes, estados y respuesta:** Abierto/cerrado, Escape y cancelación; foco seguro al eliminar.
- **Accesibilidad y tokens:** aplicar los campos comunes; Superficie overlay y foco semánticos.
- **Procedencia y verificación:** catálogo P0 y especificación original. [Caso y alcance para P15](verificaciones/evidencia-catalogo-p0.md#p15).

<a id="p16"></a>
## P16 — Theming

- **Propósito y uso:** Aplicar roles semánticos en ambos temas. Ejemplo documental: Cambiar el tema de la demostración.
- **No uso:** Crear una paleta local o asumir que todo producto ya soporta oscuro.
- **Anatomía / API:** Tokens corporativos, adaptador Luma y superficies UI. Es una composición, sin export propio.
- **Variantes, estados y respuesta:** Claro/oscuro y overlays coherentes.
- **Accesibilidad y tokens:** aplicar los campos comunes; Tokens de brand y alias Luma; sin nuevos valores corporativos.
- **Procedencia y verificación:** catálogo P0 y especificación original. [Caso y alcance para P16](verificaciones/evidencia-catalogo-p0.md#p16).

