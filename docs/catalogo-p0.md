# Catálogo exacto P0 — definición previa a implementación

Fecha 2026-12-11. Descomposición técnica de ADR-0031. No acredita código ni exports. Mantener IDs de la especificación original, con C35 como extensión explícita para enlaces. API concreta y estado de implementación se verifican en G1. No instalar ni crear componentes durante esta definición.

La [auditoría de APIs reales](verificaciones/auditoria-p0-apis-reales.md) clasifica cada ID y se complementa con la [evidencia final del catálogo por ID](verificaciones/evidencia-catalogo-p0.md). [ADR-0033](decisions/0033-catalogo-y-ejemplo-en-repositorio-ui.md) ubica catálogo/ejemplo en repo UI, piloto en producto y prueba de distribución en consumidor independiente.

## Fundamentos obligatorios

Tokens claros/oscuros generados desde `brand`, adaptador semántico Luma, tipografía/identidad corporativas, Lucide, foco, targets y movimiento reducido. Registro de excepciones EX01–EX05. Dependencias verificadas y avisos de licencias. No una segunda paleta ni una segunda escala de radios.

## Componentes — 18 contratos

| ID | Contrato y alcance exacto | Estrategia y aceptación distintiva |
|---|---|---|
| C01 | Button — primary, secondary, ghost, destructive, sm/md/lg, disabled, loading | Helm Luma. Loading conserva nombre e impide duplicados. Targets ≥44 aunque el tamaño visual sea menor. |
| C02 | IconButton — acción y navegación auxiliar | Composición C01 + Lucide. Nombre obligatorio, icono decorativo, tooltip no imprescindible. |
| C03 | Input — text/email/search, readonly, required, disabled, error | Helm/nativo. Helm con Angular Forms; `BigsoTextFieldComponent` conserva el valor observable tras editar para compatibilidad con usos existentes. El host puede escuchar `valueChange`. |
| C04 | Field/Label — etiqueta, ayuda, error | Helm o composición aprobada. IDs únicos y asociaciones verificadas, foco al primer error al enviar. |
| C05 | NativeSelect — selección simple | HTML nativo dentro de UI, etiqueta, placeholder, opción deshabilitada y error. Sin combobox. |
| C06 | Textarea — nota opcional del cliente | Nativo/Helm, etiqueta, resize, readonly/disabled/error. La nota no es requisito para crear cliente. |
| C07 | Checkbox — binario y mixto | Brain/nativo. Espacio, etiqueta y estados disabled/error. No obliga a selección masiva del CRUD. |
| C13 | Card — header/body/footer opcionales | Helm Luma. Superficie no interactiva por defecto, sin variante glass nueva. |
| C14 | Badge — neutral, éxito, advertencia, error | Helm Luma y roles brand. Texto significativo y contraste, sin depender solo de color. |
| C17 | Dialog/AlertDialog — formulario, detalle y confirmación destructiva | Brain/Helm. Título, foco, Escape, cancelación y retorno. Acción segura inicial para eliminar. Sin cinco variantes decorativas. |
| C19 | Dropdown/Menu — acciones de fila | Brain/Helm. Un nivel, teclado, foco, opción deshabilitada, selección y cierre. Sin submenús ni casillas de menú en P0. |
| C24 | Breadcrumb — jerarquía simple | Helm/composición nav, lista y enlaces C35. Página actual anunciada. Sin colapso inteligente. |
| C25 | Pagination — anterior/siguiente, actual y total | Helm/composición controlada. Extremos deshabilitados, total cero, nombres accesibles. Sin saltos de página arbitrarios. |
| C26 | Table — columnas, caption y orden | HTML semántico + Helm. Headers/scope, aria-sort y acciones no disparan navegación de fila. Sin virtualización. |
| C27 | Alert — información, éxito, advertencia, error | Helm/composición. Severidad textual y semántica de anuncio apropiada, acción/reintento cuando aplique. |
| C29 | Skeleton — filas y contenido de tarjeta | Helm. No foco, no contenido falso anunciado, reduced motion y espacio reservado. |
| C31 | Sidebar primitives — contenedor, trigger, grupos e items | Brain/Helm Luma. Expansión/colapso, nombres en icon-only. Modalidad móvil coordinada por L01. |
| C35 | Link — navegación interna, externa y fragmento | Contrato existente de UI o adaptación. Destinos del consumidor, foco y anuncio de nueva pestaña si aplica. No convertir acciones en enlaces. |

Son 18 contratos lógicos, no 18 clases nuevas ni promesa de exports upstream con esos nombres. Las dependencias técnicas de Helm (Sheet, Separator, Tooltip, utilidades, etc.) se inventarían como internas salvo API pública aprobada por necesidad del P0. Si una dependencia exige nuevo contrato público, registrar cambio de catálogo antes de ampliar.

## Bloques — ocho contratos

| ID | Contrato | API conceptual y aceptación |
|---|---|---|
| B01 | AppSidebar | Navegación/contexto proporcionados, activo, grupos expandibles, expanded/collapsed/overlay. Emite intención o navega por destino aportado. Sin permisos propios. |
| B02 | GlobalHeader | Trigger/contexto/acciones/cuenta proyectables. Sin ocultar acciones esenciales en móvil ni servicios propios. |
| B03 | PageHeader | Breadcrumb opcional, h1, descripción y acciones. Un CTA primario, wrap móvil. |
| B04 | FilterToolbar | Búsqueda por submit, estado todos/activo/inactivo, limpiar y contador. Emite estado tipado y no consulta servicios. |
| B05 | DataTable | C26 + C25 y estados. Controlada, no seleccionable, recibe filas/total/orden/página/carga. Emite cambios. Modo local del ejemplo explícito. Contrato permite consumidor remoto sin implementarle HTTP. |
| B06 | EmptyState | Sin registros y sin resultados diferenciados. Acción crear o limpiar según capacidades suministradas. |
| B07 | ErrorState | Mensaje seguro y reintento. Resultado de reintentar observable y foco coherente. |
| B08 | LoadingState | Región aria-busy, skeleton y mensaje. Sin saltos grandes ni controles ficticios enfocables. |

El menú de perfil existente es una dependencia de compatibilidad del header y tiene prueba de regresión obligatoria. No se rediseña B09 UserMenu ni WorkspaceSwitcher en P0. Sus acciones y servicios siguen siendo responsabilidad del host.

## Layouts y convenios

- L01 Application Shell — header, sidebar, un main y contenido proyectado. Expanded/collapsed en escritorio y overlay bajo 1024 px. El breakpoint sigue el baseline ya aprobado y debe verificarse contra implementación. Anchuras y altura de regiones se derivan de Luma y los tokens existentes, sin aprobar automáticamente 256/64 px del documento original. Scroll y foco explícitos.
- L03 Collection/CRUD — PageHeader, filtros, tabla/estados y paginación. Crear/editar cliente en diálogo acotado, detalle de lectura y eliminación confirmada. Sin bulk actions, gallery ni vista maestro-detalle adicional.
- LP01–LP08 — Stack, Split, Grid, Gallery, Center, Cluster, Container y Level como convenios documentales de composición con tokens. No ocho componentes Angular nuevos. Solo los convenios usados necesitan ejemplo ejecutable en el CRUD, los restantes requieren definición y ejemplo documental.

## Patrones — doce fichas

P01 Navigation, P02 Filtering, P03 Search, P04 CRUD, P05 Forms, P07 Confirmation, P08 Feedback, P10 Responsive, P13 Data presentation, P14 Accessibility, P15 Overlays y P16 Theming. Las [fichas documentales](fichas-p0-convenios-patrones.md) registran decisión, ejemplo/contraejemplo y dependencias; la [matriz de verificación](verificaciones/evidencia-catalogo-p0.md) identifica el caso acreditado por ID y el alcance documental de Gallery. Sin internacionalización completa, densidad alternativa, permisos de negocio, bulk actions ni guard global de cambios sin guardar. En el diálogo P0 cancelar descarta el borrador y no modifica filas.

## Contrato del ejemplo y estados

Cliente con ID local, nombre obligatorio no vacío, correo obligatorio válido, estado activo/inactivo y nota opcional. Crear IDs únicos locales, conservar ID al editar, eliminar solo tras confirmar. Búsqueda por nombre/correo sobre el dataset completo, filtro de estado, orden nombre/correo ascendente/descendente, cinco filas por página, dieciocho registros iniciales. Al cambiar búsqueda/filtro reiniciar página, al eliminar ajustar página si queda fuera de rango. Formato de texto sin HTML aportado por usuarios. No envío ni persistencia remota.

Estado por cada pieza según aplique. Campo inválido no aparece antes de interacción/envío. Sin datos/cero resultados/carga/error/éxito se activan de forma reproducible. Un botón visible tiene resultado observable o disabled con explicación. Temas, teclado y responsive según el objetivo. No prometer variantes adicionales.

## Gate previo al código

La [matriz final](verificaciones/evidencia-catalogo-p0.md) registra IDs, exports, demos y pruebas. Los 28 contratos con código verifican exports públicos; 19 composiciones tienen evidencia ejecutable y LP04 queda documental, excluida de L03. Una falta no habilita inventar un export. La evidencia Maia no acredita Luma.

## Resolución posterior a la auditoría

El [plan de brechas](propuestas/resolucion-brechas-p0.md) define por ID la solución prevista y su prueba. El [ensayo Luma](verificaciones/viabilidad-luma-consumidor.md) acredita una muestra de cuatro recetas empaquetadas, no implementación completa de P0.

### Recetas y candidato aislado

[Ensayo del paquete completo](verificaciones/luma-paquete-completo.md) con APIs reales del candidato, cobertura y pendientes por sección. El candidato se integró en Bigso UI; el piloto no se migró. La evidencia histórica describe el candidato aislado en la fecha de la prueba.

### Contratos funcionales verificados en candidato

[CSS, Forms y Button/IconButton](verificaciones/luma-css-formularios-botones.md) registra APIs exactas, compatibilidad, adaptaciones EX01/EX03, pruebas y límites. Los nuevos inputs required/aria-describedby de NativeSelect y aliases de tamaño del botón están en Bigso UI integrada; no se migró el piloto.

### Catálogo generado

El [índice JSON](catalogo-p0-generado.json) se genera con `scripts/generar-catalogo-p0.py` a partir de los IDs normativos y las declaraciones de tipos del tarball candidato. Comprueba nombres exportados, no acredita cobertura individual ni estabilidad.

### Contrato heredado de entrada

La receta `hlmInput` usa Angular Forms. El componente existente `BigsoTextFieldComponent` conserva `value` tras la entrada y emite `valueChange`: la pantalla de roles del piloto lee `roleName.value` sin enlazar ese evento. La prueba aislada del consumidor confirmó ese uso; cambiarlo requeriría tratar la incompatibilidad. `BigsoCheckboxComponent` conserva su comportamiento previo: emite `checkedChange` sin asignar `checked`; al interactuar, limpia `indeterminate` y emite `indeterminateChange`. Ver [evidencia de integración](verificaciones/preparacion-integracion-p0.md).
