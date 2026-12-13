# Resolución técnica de brechas P0

Fecha 2026-12-11. Plan dentro de ADR-0031/0032/0033. No cambia alcance ni declara APIs nuevas como existentes. Basado en la [auditoría](../verificaciones/auditoria-p0-apis-reales.md) y [ensayo Luma](../verificaciones/viabilidad-luma-consumidor.md). Carlos Montes conserva mantenimiento. Este paso define implementación posterior, no la ejecuta.

## Reglas transversales

- Preferir contratos composables de Helm/Brain. No envolver automáticamente cada directiva ni publicar internals por comodidad.
- Conservar imports y comportamiento usados por consumidores actuales durante el P0. Añadir API recomendada neutral y documentar compatibilidad de aliases Maia, sin borrado/deprecación/publicación.
- Usar Reactive Forms sobre controles nativos decorados con recetas públicas para el nuevo ejemplo. El formulario pertenece a la aplicación, no a la biblioteca. No introducir CVA en todos los wrappers por defecto. Los wrappers existentes que se usen con Forms requerirán adaptador documentado o CVA y prueba específica antes de anunciar soporte.
- Eliminar mutación de entradas en wrappers solo con prueba de consumidor actual y ajuste de pruebas que hoy esperan esa mutación. Emitir intenciones y dejar que el host actualice su estado.
- Conservar los alias cromáticos canónicos y `--radius` base del tema oficial. Eliminar los remapeos geométricos anteriores únicamente en el nuevo adaptador Luma. EX01–EX05 son el límite de adaptación.

## Resolución por contrato

| ID | Resolución prevista | Prueba que permite cerrar la brecha |
|---|---|---|
| C01 | HlmButton Luma como primitiva. Conservar wrapper BigsoButton para loading y API existente, reutilizando la receta internamente. Añadir correspondencia sm/md/lg sin eliminar medium/large. | Variantes, nombre durante loading, prevención duplicado, targets y consumidor de API anterior. |
| C02 | Receta de composición C01 + Ng Icons, sin clase IconButton obligatoria. | Nombre accesible, Enter/Espacio, icono decorativo y 44×44. |
| C03 | HlmInput Luma sobre input nativo con FormControl en el ejemplo. Wrapper existente deja de asignar su entrada value y emite valueChange. | FormControl actualiza vista/modelo, readonly/error y prueba de host para wrapper sin mutación. |
| C04 | Cotejar Field/Label oficial de CLI instalada. Publicar receta mínima componible que asocie label/help/error a input nativo, evitando doble etiqueta. | Dos campos sin IDs duplicados, descripción/error y primer error enfocado. |
| C05 | Mantener select nativo por EX04. Adaptar presentación coherente Luma y relación Field. Forms nativo en ejemplo. | Selección por teclado, disabled, placeholder, error y modelo controlado. |
| C06 | Cotejar Textarea oficial compatible y usar textarea nativo con Field. No forzar altura h-9 de Input. | Resize, multilinea, readonly/disabled/error y Forms. |
| C07 | Mantener semántica nativa o receta Brain acreditada. Wrapper emite checked/indeterminate sin mutar entradas, con visual Luma. | Espacio y mixed controlados por host, Forms en receta recomendada y regresión del wrapper. |
| C13 | Helm Card Luma. Usar nombres públicos neutrales existentes HlmCardImports. Conservar alias BigsoMaiaCardImports como compatibilidad histórica. | Slots, tema, geometría oficial y compilación de imports antiguos/nuevos recomendados. |
| C14 | Helm Badge Luma con correspondencia semántica documentada para neutral/éxito/aviso/error. No pasar variantes inexistentes al input. | Compilación de cada receta y contraste de pares reales. |
| C17 | Dialog Brain/Helm Luma para formulario/detalle/confirmación P0. Conservar ConfirmDialog nativo usado en IAM hasta decisión de migración posterior. | Foco seguro al eliminar, Escape/retorno/cancelar sin mutación, nombre y tema de overlay. |
| C19 | Cotejar Menu/Dropdown oficial de la CLI antes de generar. Un nivel, sin reutilizar el menú de perfil. | Acciones de fila, flechas, disabled, cierre y foco. Si receta no disponible, documentar alternativa antes de codificar. |
| C24 | Receta nav/lista + Link, preferir Helm disponible. No nuevo componente si la composición cumple. | aria-current, enlaces públicos y jerarquía simple. |
| C25 | Receta controlada sobre botones Luma, usando Helm si disponible. Actual/total y cambios pertenecen al consumidor. | Extremos, cero resultados y anuncio actual/total. |
| C26 | Conservar Table semántica, adaptar Helm Luma. Añadir el contrato mínimo de orden y acción/celda necesario para B05 sin sustituir datos por servicios. | aria-sort, caption/scope y acciones que no navegan accidentalmente. |
| C27 | Conservar Notice como API histórica. Recomendar Alert Luma/receta equivalente con severidad y acción, sin duplicar anuncios. | Error/retry, información inicial no intrusiva y contraste. |
| C29 | Exponer contrato Skeleton por API pública elegida, no deep import. Receta Luma decorativa. | Sin foco/anuncio falso, espacio reservado y reduced motion. |
| C31 | Mantener primitivas internas cuando L01/B01 las encapsulen. Publicar solo lo necesario para composición documentada. | Prueba de API pública consumible y ausencia de imports internos en ejemplo. |
| C35 | Mantener política de navegación del Link, adaptar presentación mínima Luma. Documentar anuncio textual de nueva pestaña. | Clic modificado, fragmentos, externo, _blank y foco. |
| B01 | Extraer responsabilidad de navegación de la composición administrativa existente o documentar receta pública, evitando tercer sidebar. | Grupos/activo/colapso y nombres icon-only. |
| B02 | Header de aplicación como composición del shell, no reutilizar cabecera de marketing. Mantener slot de perfil. | Acciones disponibles en móvil, perfil intacto y trigger visible. |
| B03 | Receta pública PageHeader con título/descripción/breadcrumb/acciones. | Un h1, un CTA primario y wrap con etiquetas largas. |
| B04 | Bloque controlado, búsqueda por submit, filtro estado, contador y limpiar. | Eventos tipados, filtros activos y reinicio de página decidido en host. |
| B05 | Bloque DataTable compuesto de C26/C25 y B06–B08. Sin selección en P0. Recibe filas/total/orden/página/estado y emite intenciones. | Dataset local completo filtrado antes de paginar, no filtrado parcial engañoso. |
| B06 | EmptyState con tipo sin registros/sin resultados y acción viable del host. | Crear vs limpiar, sin permiso implícito ni acción inerte. |
| B07 | ErrorState con reintento por evento/slot, sin datos técnicos sensibles. | Error→reintento→éxito observable y foco coherente. |
| B08 | LoadingState con aria-busy en región afectada y Skeleton de tabla. | Sin salto importante, sin acciones ficticias y mensaje accesible. |
| L01 | Adaptar shell existente a Luma. Alinear media query del servicio y clases responsive al mismo límite: overlay bajo 1024 y escritorio desde 1024. No basta cambiar solo mobileBreakpoint. | 1023/1024, un main, scroll, Escape/retorno y perfil. |
| L03 | Composición de B03–B08 y C17 en aplicación de ejemplo dentro de repo UI. | CRUD de clientes completo con 18 registros, cinco filas y cancelación sin efectos. |

## Documentación y distribución

LP01–LP08 siguen como convenios, no componentes nuevos. Las doce fichas P01/P02/P03/P04/P05/P07/P08/P10/P13/P14/P15/P16 vinculan los casos de prueba de la tabla, sin agregar funcionalidades.

El catálogo generado se deriva de IDs y exports reales. No usar el JSON de auditoría como catálogo final. Catálogo/ejemplo estarán separados del paquete publicable en repo UI según ADR-0033. Antes de implementarlos se elegirá una herramienta compatible con el baseline y se verificará que no obliga a ampliar versiones. No instalar Storybook sin esa comprobación.

La siguiente evidencia de consumo debe usar el paquete completo @bigso/ui. Conservar los peers heredados hasta estudiar impacto. Este ensayo pequeño no justifica retirar charts/Embla ni crear subpaquetes. Registrar una sola fila de compatibilidad vigente con artefacto/SRI inequívoco y mantener el historial identificado como tal.

## Orden y paradas

1. Contratos de Forms, Field, Button y adaptador Luma, con pruebas de compatibilidad.
2. Primitivas requeridas, navegación/shell y estados completos.
3. Tabla, filtros, paginación y CRUD completo.
4. Catálogo generado, ejemplo, consumidor del paquete completo y aceptación según objetivo.

No migrar el piloto en la prueba actual. No añadir nuevos elementos a P0, submenús, selección masiva ni autenticación. Una investigación y un reintento dirigido por bloqueo. Una incompatibilidad obligatoria no resuelta se registra y eleva sin certificar la pieza.

## Evidencia posterior — CSS, Forms y Button

El [candidato aislado](../verificaciones/luma-css-formularios-botones.md) resuelve advertencias CSS y acredita los recorridos funcionales de C01/C02/C03/C04/C05/C06/C07. La integración central, revisión a11y completa y aceptación ejecutiva siguen abiertas. No se migra el piloto.
