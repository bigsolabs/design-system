# Evidencia del catálogo P0 por ID

Se verificó el ejemplo de producción que consume `bigso-ui-p0-luma-accesible.tgz`. Cada fila delimita qué acredita la prueba y conserva el estado Piloto. Las pruebas de contraste y VoiceOver del consumidor independiente se registran por separado. [Verificación del artefacto final](tabla-luma-p0/README.md)

| ID | Caso comprobado y alcance | Evidencia |
|---|---|---|
| <a id="lp01"></a>LP01 | La etiqueta de búsqueda precede al campo en el DOM y queda encima a 375 y 1440 px. | [Comprobación DOM](tabla-luma-p0/composiciones.cjs) · [Resultado](tabla-luma-p0/composiciones.log) |
| <a id="lp02"></a>LP02 | En filtros, la búsqueda ocupa el espacio flexible y el selector conserva ancho natural en escritorio. Ambos controles caben y se muestran a 375 px. No se acredita una variante de dos paneles. | [Comprobación DOM](tabla-luma-p0/composiciones.cjs) · [Resultado](tabla-luma-p0/composiciones.log) |
| <a id="lp03"></a>LP03 | El formulario del diálogo usa grid de una columna y separación entre campos. No se acredita una cuadrícula multicolumna. | [Comprobación DOM](tabla-luma-p0/composiciones.cjs) · [Resultado](tabla-luma-p0/composiciones.log) |
| <a id="lp04"></a>LP04 | Definición y ejemplo documental. El CRUD L03 excluye Gallery. La vista de superficies muestra tarjetas apiladas, sin una galería adaptable acreditada. | [Ficha documental](../fichas-p0-convenios-patrones.md#lp04) · [Alcance de L03](../catalogo-p0.md#layouts-y-convenios) |
| <a id="lp05"></a>LP05 | La vista de superficies ocupa el ancho disponible a 375 px y centra su contenedor con ancho máximo a 1440 px. | [Comprobación DOM](tabla-luma-p0/composiciones.cjs) · [Resultado](tabla-luma-p0/composiciones.log) |
| <a id="lp06"></a>LP06 | Las acciones de los escenarios conservan visibilidad. Caben en una línea a 1440 px y envuelven a 375 px. | [Comprobación DOM](tabla-luma-p0/composiciones.cjs) · [Resultado](tabla-luma-p0/composiciones.log) |
| <a id="lp07"></a>LP07 | El `main` del CRUD tiene relleno y cabe en la ventana en los dos anchos probados. | [Comprobación DOM](tabla-luma-p0/composiciones.cjs) · [Resultado](tabla-luma-p0/composiciones.log) |
| <a id="lp08"></a>LP08 | El encabezado agrupa título y CTA con una fila flexible que permite envoltura en ambos anchos. | [Comprobación DOM](tabla-luma-p0/composiciones.cjs) · [Resultado](tabla-luma-p0/composiciones.log) |
| <a id="p01"></a>P01 | Navegación de escritorio y móvil del shell. Se comprobaron enlaces a fragmento y enlace externo. | [Informe del ejemplo final](tabla-luma-p0/README.md) · [Recorridos](tabla-luma-p0/crud-luma-resultados.json) |
| <a id="p02"></a>P02 | Filtro de estado sobre el conjunto, limpieza y cero resultados. | [Campos filter y zeroResults de los recorridos](tabla-luma-p0/crud-luma-resultados.json) |
| <a id="p03"></a>P03 | La búsqueda recorre el conjunto completo, incluido un resultado fuera de la página inicial. | [Campo searchFullDataset de los recorridos](tabla-luma-p0/crud-luma-resultados.json) |
| <a id="p04"></a>P04 | Alta, detalle, edición con ID estable, confirmación y cancelación de borrado. El ajuste de última página se comprobó en un escenario específico. | [Recorridos y campos create, detailEscaped, editStableId, deleteCancel y lastPageAdjusted](tabla-luma-p0/crud-luma-resultados.json) |
| <a id="p05"></a>P05 | Formularios del ejemplo con error de validación, foco, envío y cancelación. Las variantes de los controles individuales conservan evidencia propia de Forms. | [Informe del ejemplo final](tabla-luma-p0/README.md) · [Evidencia de controles](luma-css-formularios-botones.md) |
| <a id="p07"></a>P07 | Confirmación destructiva con Cancelar como foco seguro y cancelación sin borrar el registro. | [Campos deleteSafeFocus y deleteCancel de los recorridos](tabla-luma-p0/crud-luma-resultados.json) |
| <a id="p08"></a>P08 | Carga, error y reintento, vacío con CTA y estados del CRUD. | [Campos loading, retry, emptyCreateFocus y zeroResults de los recorridos](tabla-luma-p0/crud-luma-resultados.json) |
| <a id="p10"></a>P10 | Shell y colección en 375, 768, 1024 y 1440 px. Evidencia de overflow global y navegación móvil en el ejemplo final. | [Informe del ejemplo final](tabla-luma-p0/README.md) · [Recorridos](tabla-luma-p0/crud-luma-resultados.json) |
| <a id="p13"></a>P13 | Tabla etiquetada, orden anunciado y cambio de indicador por dirección, en claro y oscuro. | [Prueba de orden](tabla-luma-p0/bigso-p0-sort.cjs) · [Resultado](tabla-luma-p0/bigso-p0-sort.log) · [Trazabilidad de la tabla](trazabilidad-tabla-p0.md) |
| <a id="p14"></a>P14 | Teclado, foco, contraste inspeccionado y revisión de VoiceOver aceptada para el ejemplo principal. | [Informe del ejemplo final](tabla-luma-p0/README.md) · [Acta de VoiceOver](recorrido-voiceover-crud.md) |
| <a id="p15"></a>P15 | Modal de edición y confirmación, Escape, foco inicial seguro, ciclo de tabulación y retorno en los casos inspeccionados. | [Prueba de foco](tabla-luma-p0/bigso-final-manual.cjs) · [Resultados](tabla-luma-p0/bigso-final-manual-resultados.json) |
| <a id="p16"></a>P16 | Cambio manual de tema y recorridos en ambos temas. El contraste del consumidor independiente tiene su propia verificación. | [Campo manualTheme de los recorridos](tabla-luma-p0/crud-luma-resultados.json) · [Informe del ejemplo final](tabla-luma-p0/README.md) |

## Reproducción

Con el ejemplo final servido por su servidor local, ejecuta `node docs/verificaciones/tabla-luma-p0/composiciones.cjs http://127.0.0.1:44524` desde el repositorio de documentación. Usa Playwright disponible en el entorno o indica su ruta mediante `PLAYWRIGHT_MODULE`. `CHROME_BIN` permite indicar Chrome instalado. Las comprobaciones se ejecutaron con Chrome a 375 y 1440 px. [Salida de la comprobación](tabla-luma-p0/composiciones.log)

`python3 scripts/generar-catalogo-p0.py TAR_UI RAÍZ_REPO_UI` valida los 48 IDs únicos, las rutas y anclas de documentación y evidencia, las rutas de las demos y los exports públicos de los 28 contratos con código. Resultado del catálogo: 19 de los 20 convenios y patrones tienen evidencia ejecutable por ID. LP04 cumple el alcance documental con ejemplo y contraejemplo en su ficha. Sus tarjetas adaptables no forman parte de la composición L03 aprobada.
