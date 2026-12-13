# Bloques de colección controlados — candidato P0

Fecha 2026-12-11. Sin migrar piloto ni biblioteca central. Implementados en `lib/p0/collection.ts` del candidato y exportados desde la raíz pública del paquete. No se usan imports internos en el consumidor.

| Contrato | API real del candidato |
|---|---|
| B03 PageHeader | BigsoPageHeaderComponent: title, description, actionLabel, breadcrumbs; action. Breadcrumb simple con página actual. |
| B04 FilterToolbar | BigsoFilterToolbarComponent: id, value {query,status}, total, statusOptions, searchLabel; filterChange. Borrador local hasta submit, limpiar emite estado vacío. |
| C25 Pagination | BigsoPaginationComponent: page (base 1), total, pageSize, label; pageChange. Total cero muestra 0 de 0 y ambos extremos deshabilitados. |
| B05/C26 DataTable | BigsoDataTableComponent: columns, rows, caption, total, page/pageSize, sort, state, actions y cellTemplates; pageChange/sortChange/rowAction/retry/emptyAction. Sin selección ni servicios. |
| B06 EmptyState | BigsoCollectionEmptyComponent: kind empty/no-results, actionLabel; action. |
| B07 ErrorState | BigsoCollectionErrorComponent: message; retry. Reutiliza Notice y acción de reintentar. |
| B08/C29 LoadingState | BigsoCollectionLoadingComponent, skeleton decorativo no enfocable y región ocupada con mensaje. |
| B01/B02 | Permanecen compuestos por BigsoAdminLayoutComponent, slots de marca/header/footer y perfil. Regresión independiente ya registrada. |

C19 usa Dropdown oficial de un nivel para acciones de fila. El host aporta acciones deshabilitadas y atiende intenciones. C24 conserva Breadcrumb oficial y Link público. Se corrigió el enlace de nombre accesible de Pagination usando su input [aria-label], evitando competir con un host binding de Spartan.

El ejemplo de bloques aplica filtros sobre los seis registros completos antes de ordenar/paginar. La biblioteca no mantiene ni filtra ese dataset. La selección de acción no navega la fila. Cambiar búsqueda/filtro reinicia página en el host. No se introduce autorización ni persistencia.

Pasaron ocho recorridos de producción en 375/768/1024/1440 × 1000 claro/oscuro. Se verificaron submit explícito, filtro activo y limpieza, orden anunciado, última página, cero resultados, colección vacía y sus acciones diferentes, opción de menú deshabilitada, foco/retorno de menú, loading sin controles falsos, error/reintento con recuperación de foco y overflow controlado. La región pasó de 488.5 px con cinco filas a 392 px durante la carga, medida conservada para revisión visual final, sin afirmar estabilidad geométrica perfecta.

[Prueba](luma-bloques/blocks.spec.cjs), [resultados](luma-bloques/blocks-resultados.json), [log](luma-bloques/blocks-tests.log), [biblioteca](luma-bloques/build-blocks.log), [consumidor](luma-bloques/consumer-build-blocks.log), [pack](luma-bloques/pack-blocks-final.json), [móvil oscuro](luma-bloques/blocks-375-dark.png), [escritorio](luma-bloques/blocks-1440-light.png).

Contrato funcional automatizado verificado en candidato. No implica revisión accesible final, lector de pantalla ni promoción a Estable. Las fuentes completas se archivan junto al siguiente ensayo de CRUD. El título de Notice usa un contenedor tipográfico, evitando imponer un nivel h3 donde no haya sección h2.
