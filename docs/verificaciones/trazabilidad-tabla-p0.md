# Trazabilidad de la tabla P0

Fecha: 12 de diciembre de 2026. La referencia de estilos es **Spartan Luma**, según ADR-0031 y ADR-0032. No se ha solicitado una nueva excepción estética.

| Fuente | Aplicación concreta | Límite |
|---|---|---|
| Bigso Corporate Design System y ADR-0032 | Paleta semántica para superficie, texto, borde y foco en ambos temas; controles de 44 px (EX01 y EX03). | No se inventan colores ni radios de marca. |
| Spartan CLI 1.10.0, Helm Luma y Brain 1.11.2 | `HlmTable` conserva la receta generada, incluido `p-3` de celdas; `HlmCard` aporta su superficie, sombra y radio. Orden y menú se componen con sus botones y dropdown; iconos Lucide mediante Ng Icons (EX05). | La comparación verificable es contra la fuente generada localmente con CLI 1.10.0; la documentación web puede mostrar versiones más recientes. La tabla es una composición, no un DataTable predefinido de Spartan. |
| [TailAdmin, inventario local](../propuestas/tailadmin-angular-reference/inventario-vistas.md) | Composición administrativa: listado agrupado con filtros, acciones y paginación. | Referencia estructural; no se copian clases, valores ni código. |
| [Carbon Data Table](https://carbondesignsystem.com/building-blocks/core/components/data-table/guidelines/) | Identificación visible de columnas ordenables y dirección de orden. | Se usan las primitivas Spartan y `aria-sort`; Carbon no sustituye la implementación. |
| [PatternFly Table](https://www.patternfly.org/components/table/design-guidelines/) | Referencia complementaria de densidad y agrupación de tablas. | El P0 conserva tabla semántica con scroll local en móvil; no se adopta una vista apilada. |
| shadcn/ui y Preline | Referencias disponibles para otras composiciones. | No se identificó una aportación específica necesaria para esta tabla; no se declara uso. |

`BigsoDataTableComponent` contiene una región con nombre y foco para scroll horizontal, tabla nativa, caption, encabezados y botones de orden. El encabezado ordenado expresa dirección con `aria-sort`; los iconos de Lucide son decorativos. El color de línea `border-border` aplica el rol semántico corporativo de EX01, porque el borde de la receta sin esta homologación heredaba el color del texto. El contenedor usa `hlmCard` sin inventar radio, borde o sombra. El requisito de foco visible y botones de al menos 44 px corresponde a EX03.

El ajuste anterior `rounded-2xl`, `border`, `bg-muted/50` en cabecera y `py-2` no procedía directamente de Table ni de Card Luma y se retiró; no se presenta como una excepción aprobada. Las fuentes externas se usan como referencia conceptual: no se incorpora código de ellas, por lo cual no se atribuye una licencia de código copiado.

Modern Web Guidance se consultó para semántica, región desplazable y ordenación; es una ayuda técnica adicional, no una fuente de identidad o composición. Su sugerencia de apilar la tabla y añadir cabeceras pegajosas no se incorporó: el P0 fija scroll local y no exige ese comportamiento.
